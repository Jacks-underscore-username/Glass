// The website here is just for dev reasons, and is not needed for Glass at all

import Color from './Color/Color.js'
import { Glass } from './Glass.js'

const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('canvas'))

const glass = new Glass(canvas)

glass.showPanes = true
glass.showBounds = true

const pane = glass.createPane(25, 25, 50, 50)

glass.on('beforeRender', () => {
  for (let x = 0; x <= 100; x += 25)
    for (let y = 0; y <= 100; y += 25) {
      glass.arc({ x, y, radius: 5 }, '#fff')
      glass.text({ x, y, size: 2, text: x + ', ' + y, alignment: 'center', baseline: 'middle' }, '#000')
    }

  pane.rect({ x: -10, y: -10, width: 10, height: 10 }, '#0f0')
  pane.rect({ x: 10, y: 10, width: 10, height: 10 }, '#060')
})

// TODO
// Show bounds of entries in panes
// Show areas of entries in panes
// Let panes move / scale
// Detect clicks in panes
// Make panes removable
// Make everything a pane???
// Make render entries stick by default, using a weak set to store them???
