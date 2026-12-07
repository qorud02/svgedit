import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { putLocale, t } from '../../src/editor/locale.js'

vi.mock('../../src/editor/components/jgraduate/jQuery.jGraduate.js', () => ({
  jGraduate: { Paint: class {} },
  jGraduateMethod: () => {}
}))

vi.mock('../../src/editor/components/PaintBox.js', () => ({
  default: class PaintBox {
    setPaint () {}
    update () {}
  }
}))

describe('se-colorpicker tooltip', () => {
  beforeAll(async () => {
    globalThis.svgEditor = {
      configObj: {
        curConfig: {
          imgPath: ''
        }
      },
      $click () {}
    }
    await import('../../src/editor/components/seColorPicker.js')
  })

  beforeEach(() => {
    document.body.textContent = ''
  })

  const createPicker = (type) => {
    const picker = document.createElement('se-colorpicker')
    picker.setAttribute('type', type)
    return picker
  }

  const labelTitle = (picker) => {
    return picker.shadowRoot.getElementById('label').getAttribute('title')
  }

  it('init replaces an untranslated tooltip once the locale is ready', async () => {
    const fill = createPicker('fill')
    const stroke = createPicker('stroke')

    expect(labelTitle(fill)).not.toBe('Pick a Fill Paint and Opacity')
    expect(labelTitle(stroke)).not.toBe('Pick a Stroke Paint and Opacity')
    expect(labelTitle(fill)).not.toBe('config.pick_paint_opavity')
    expect(labelTitle(stroke)).not.toBe('config.pick_paint_opavity')

    await putLocale('en', ['en'])
    fill.init()
    stroke.init()

    expect(labelTitle(fill)).toBe('Pick a Fill Paint and Opacity')
    expect(labelTitle(stroke)).toBe('Pick a Stroke Paint and Opacity')
  })

  describe('with the English locale loaded', () => {
    beforeAll(async () => {
      await putLocale('en', ['en'])
    })

    it('sets the translated fill tooltip', () => {
      const picker = createPicker('fill')
      expect(labelTitle(picker)).toBe(t('ui.pick_fill_paint_opacity'))
      expect(labelTitle(picker)).toBe('Pick a Fill Paint and Opacity')
    })

    it('sets the translated stroke tooltip', () => {
      const picker = createPicker('stroke')
      expect(labelTitle(picker)).toBe('Pick a Stroke Paint and Opacity')
    })

    it('updates the tooltip when the type changes after init', () => {
      const picker = createPicker('fill')
      picker.init()
      picker.type = 'stroke'
      expect(labelTitle(picker)).toBe('Pick a Stroke Paint and Opacity')
    })
  })
})
