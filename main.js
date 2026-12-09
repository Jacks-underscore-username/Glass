// The website here is just for dev reasons, and is not needed for Glass at all

import Color from './Color/Color.js'
import { Glass } from './Glass.js'

const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('canvas'))

const glass = new Glass(canvas)

glass.showBounds = true
//glass.showAreas = true
//glass.showAreasOptions.hitCountForMaxColor = 2
glass.renderMode = 'manual'
glass.on('beforeRender', () => {
  //  glass.rect({ x: -100, y: -100, width: 250, height: 250 }, { color: '#000', debug: { hideArea: true } })
  //  glass.rect({ x: 0, y: 0, width: 50, height: 50 }, { color: '#666', debug: { hideBounds: true } })
  //  glass.text(
  //    {
  //      x: 0,
  //      y: 0,
  //      size: 15,
  //      text: 'A very long piece of text that needs more then one line.',
  //      maxWidth: 50,
  //      maxHeight: 50
  //    },
  //    '#fff'
  //  )
  for (let x = 0; x < 3; x++)
    for (let y = 0; y < 3; y++) {
      const alignment = /** @type {'left' | 'center' | 'right' } */ (['left', 'center', 'right'][x])
      const baseline = /** @type {'top' | 'middle' | 'bottom'} */ (['top', 'middle', 'bottom'][y])
      glass.rect(
        {
          x: x * 100,
          y: y * 100,
          width: 50,
          height: 50
        },
        { color: '#666', debug: { hideBounds: true } }
      )
      glass.text(
        {
          x: x * 100,
          y: y * 100,
          text: `This text has an alignment of "${alignment}" and a baseline of "${baseline}".`,
          size: 15,
          alignment,
          baseline,
          maxWidth: 50,
          maxHeight: 50,
          rotation: (0 * (((Date.now() / 1000) * 360) / 5)) % 360,
          allowWordSplitting: false
        },
        '#fff'
      )
    }
})
