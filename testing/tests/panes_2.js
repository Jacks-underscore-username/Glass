import { Glass } from '../../Glass.js'

export default /** @param {HTMLCanvasElement} canvas; @returns {Promise<void>} */ canvas =>
  new Promise(resolve => {
    const glass = new Glass(canvas)

    glass.showBounds = true

    glass.on('beforeRender', () => {
      const pane = glass.createPane(25, 25, 50, 50)
      for (let x = 0; x <= 100; x += 25)
        for (let y = 0; y <= 100; y += 25) {
          glass.arc({ x, y, radius: 5 }, '#fff')
          glass.text({ x, y, size: 2, text: x + ', ' + y, alignment: 'center', baseline: 'middle' }, '#000')
        }

      pane.arc({ x: -10, y: -10, radius: 5 }, { color: '#00f', lineWidth: 1 })
      pane.arc({ x: 10, y: 10, radius: 5 }, { color: '#00f', lineWidth: 1 })

      pane.createPane(0, 0, 20, 20).arc({ x: 100, y: 0, radius: 5 }, { color: '#f00', lineWidth: 1 })
    })

    glass.on('afterRender', () => resolve())
  })
