import { Glass } from '../../Glass.js'

export default /** @param {HTMLCanvasElement} canvas; @returns {Promise<void>} */ canvas =>
  new Promise(resolve => {
    const glass = new Glass(canvas)

    glass.showBounds = true

    glass.on('beforeRender', () => {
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
              size: 10,
              alignment,
              baseline,
              maxWidth: 50,
              maxHeight: 50,
              rotation: 45
            },
            '#fff'
          )
        }
    })

    glass.on('afterRender', () => resolve())
  })
