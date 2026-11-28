import { describe, it, expect, vi, beforeEach } from 'vitest'
import { makeBidirectionalHook } from '../../src/payload/hooks/bidirectionalSync'

describe('makeBidirectionalHook', () => {
  it('returns an afterChange hook function', () => {
    const hook = makeBidirectionalHook({
      sourceField: 'practice_areas',
      targetCollection: 'practices',
      targetField: 'related_attorneys',
    })
    expect(typeof hook).toBe('function')
  })

  it('does not throw when doc has no related field', async () => {
    const hook = makeBidirectionalHook({
      sourceField: 'practice_areas',
      targetCollection: 'practices',
      targetField: 'related_attorneys',
    })
    const mockPayload = {
      find: vi.fn().mockResolvedValue({ docs: [] }),
      findByID: vi.fn().mockResolvedValue({ id: '1', related_attorneys: [] }),
      update: vi.fn().mockResolvedValue({}),
    }
    await expect(
      hook({ doc: { id: '1' }, req: { payload: mockPayload } } as any)
    ).resolves.not.toThrow()
  })

  it('removes source from targets no longer linked', async () => {
    const hook = makeBidirectionalHook({
      sourceField: 'practice_areas',
      targetCollection: 'practices',
      targetField: 'related_attorneys',
    })

    const mockPayload = {
      // Attorney '1' previously had practice 'p1' — now has no practices
      find: vi.fn().mockResolvedValue({
        docs: [{ id: 'p1', related_attorneys: ['1', '2'] }],
      }),
      findByID: vi.fn().mockResolvedValue({ id: 'p1', related_attorneys: ['1', '2'] }),
      update: vi.fn().mockResolvedValue({}),
    }

    await hook({
      doc: { id: '1', practice_areas: [] },
      req: { payload: mockPayload },
    } as any)

    // Should have removed '1' from p1's related_attorneys
    expect(mockPayload.update).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 'p1',
        data: { related_attorneys: ['2'] },
      })
    )
  })

  it('adds source to newly linked targets', async () => {
    const hook = makeBidirectionalHook({
      sourceField: 'practice_areas',
      targetCollection: 'practices',
      targetField: 'related_attorneys',
    })

    const mockPayload = {
      // No existing links
      find: vi.fn().mockResolvedValue({ docs: [] }),
      // Target practice doesn't have this attorney yet
      findByID: vi.fn().mockResolvedValue({ id: 'p1', related_attorneys: [] }),
      update: vi.fn().mockResolvedValue({}),
    }

    await hook({
      doc: { id: 'atty1', practice_areas: ['p1'] },
      req: { payload: mockPayload },
    } as any)

    expect(mockPayload.update).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 'p1',
        data: { related_attorneys: ['atty1'] },
      })
    )
  })
})
