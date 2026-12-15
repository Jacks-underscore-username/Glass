import Color from './Color/Color.js'

/**
 * @typedef {{minX:number,minY:number,maxX:number,maxY:number}} Bounds
 *
 * @typedef {string | GlassColorGradient | CanvasGradient} GlassColor
 *
 * @typedef {object} GlassEntryDebug
 * @property {boolean} [hideBounds]
 * @property {boolean} [hideArea]
 *
 * @typedef {object} GlassEntryBase
 *
 * @property {(scale:number)=>any} scale
 * @property {(x:number,y:number)=>any} shift
 * @property {(ctx:CanvasRenderingContext2D)=>any} render
 *
 * @property {Bounds} bounds
 *
 * @property {GlassColor} color
 * @property {number} lineWidth
 * @property {CanvasRenderingContext2D['lineCap']} [lineCap]
 * @property {CanvasRenderingContext2D['lineJoin']} [lineJoin]
 * @property {number} [shadowBlur]
 * @property {string} [shadowColor]
 * @property {number} [shadowOffsetX]
 * @property {number} [shadowOffsetY]
 * @property {number} [layer]
 *
 * @property {any[]} tags
 * @property {number} x
 * @property {number} y
 * @property {number} rotation
 *
 * @property {GlassEntryDebug} [debug]
 *
 *
 * @typedef {object} GlassEntryBaseMouse
 * @property {'ignore'|'passthrough'|'consume'} mouseMode
 * @property {function} hasPoint
 * @property {function} [onClick]
 *
 *
 * @typedef {object} GlassEntryRectArgs
 * @property {'rect'} type
 * @property {number} width
 * @property {number} height
 * @property {'corner' | 'center'} coordinateMode
 *
 *
 * @typedef {GlassEntryBase & GlassEntryBaseMouse & GlassEntryRectArgs} GlassEntryRect
 *
 *
 * @typedef {object} GlassEntryArcArgs
 * @property {'arc'} type
 * @property {number} radius
 * @property {number} startAngle
 * @property {number} endAngle
 *
 *
 * @typedef {GlassEntryBase & GlassEntryBaseMouse & GlassEntryArcArgs} GlassEntryArc
 *
 *
 * @typedef {object} GlassEntryEllipseArgs
 * @property {'ellipse'} type
 * @property {number} radiusX
 * @property {number} radiusY
 * @property {number} startAngle
 * @property {number} endAngle
 *
 *
 * @typedef {GlassEntryBase & GlassEntryBaseMouse & GlassEntryEllipseArgs} GlassEntryEllipse
 *
 *
 * @typedef {object} GlassEntryTextArgs
 * @property {'text'} type
 * @property {'ignore'} mouseMode
 * @property {string} text
 * @property {number} size
 * @property {'top' | 'middle' | 'bottom'} baseline
 * @property {'left' | 'center' | 'right'} alignment
 * @property {string} font
 * @property {number} [maxWidth]
 * @property {number} [maxHeight]
 *
 *
 * @typedef {GlassEntryBase & GlassEntryTextArgs} GlassEntryText
 *
 *
 * @typedef {object} GlassEntryTriangleArgs
 * @property {'triangle'} type
 * @property {number} x1
 * @property {number} y1
 * @property {number} x2
 * @property {number} y2
 * @property {number} x3
 * @property {number} y3
 *
 *
 * @typedef {Omit<GlassEntryBase, 'x' | 'y'> & GlassEntryBaseMouse & GlassEntryTriangleArgs} GlassEntryTriangle
 *
 *
 * @typedef {object} GlassEntryLineArgs
 * @property {'line'} type
 * @property {number} x1
 * @property {number} y1
 * @property {number} x2
 * @property {number} y2
 *
 *
 * @typedef {Omit<GlassEntryBase, 'x' | 'y' | 'rotation'> & GlassEntryBaseMouse & GlassEntryLineArgs} GlassEntryLine
 *
 *
 * @typedef {GlassEntryRect | GlassEntryArc | GlassEntryEllipse | GlassEntryText | GlassEntryTriangle | GlassEntryLine} GlassEntry
 *
 *
 * @typedef {object} GlassColorGradientLinear
 * @property {'linear'} type
 * @property {number} x0
 * @property {number} y0
 * @property {number} x1
 * @property {number} y1
 *
 *
 * @typedef {object} GlassColorGradientRadial
 * @property {'radial'} type
 * @property {number} x0
 * @property {number} y0
 * @property {number} r0
 * @property {number} x1
 * @property {number} y1
 * @property {number} r1
 *
 *
 * @typedef {object} GlassColorGradientConic
 * @property {'conic'} type
 * @property {number} x
 * @property {number} y
 * @property {number} startAngle
 *
 *
 * @typedef {object} GlassColorGradientBase
 * @property {{t:number,color:string}[]} colorStops
 * @property {(t:number,color:string)=>GlassColorGradientBase} addColorStop
 *
 *
 * @typedef {GlassColorGradientBase & (GlassColorGradientLinear | GlassColorGradientRadial | GlassColorGradientConic)} GlassColorGradient
 *
 *
 * @typedef {object} GlassDrawCallOptionsBase
 * @property {GlassColor} color
 * @property {number} [lineWidth] When `lineWidth` is `0` the shape is filled instead of outlined, defaults to `0`.
 * @property {CanvasRenderingContext2D['lineCap']} [lineCap]
 * @property {CanvasRenderingContext2D['lineJoin']} [lineJoin]
 * @property {number} [shadowBlur] Defaults to `0`.
 * @property {string} [shadowColor] A canvas compatible color string.
 * @property {number} [shadowOffsetX] Defaults to `0`. TODO
 * @property {number} [shadowOffsetY] Defaults to `0`. TODO
 * @property {number} [layer] The layer used for rendering order and click events, larger numbers are added last, and so are rendered on top and are the first to be clicked.
 * @property {GlassEntryDebug} [debug]
 *
 *
 * @typedef {GlassDrawCallOptionsBase} GlassDrawCallOptionsNoMouse
 *
 *
 * @typedef {object} GlassDrawCallOptionsMouseProps
 * @property {'ignore'|'passthrough'|'consume'} [mouseMode] `ignore` lets the click through without effect, `passthrough` lets the click through while still triggering click events, `consume` triggers click events and does not let the click through.
 * @property {function} [onClick]
 *
 *
 * @typedef {GlassDrawCallOptionsBase & GlassDrawCallOptionsMouseProps} GlassDrawCallOptions
 *
 * @typedef {{rect:0,arc:0,triangle:0,line:0,ellipse:0,text:0}} SpriteAbleFuncNames
 * @typedef {{ [key in keyof SpriteAbleFuncNames]: Glass[key] }} SpriteAbleFuncMap
 * @typedef {SpriteAbleFuncMap[keyof SpriteAbleFuncMap]} SpriteAbleFunc
 */
/**
 * @template {SpriteAbleFunc} F
 * @typedef {{ func: F, shapeDefinition: Parameters<F>[0], options: Exclude<Parameters<F>[1], GlassColor>, remove: () => void }} Sprite<F>
 */
/**
 * @typedef {object} GlassPaneProps
 * @property {'pane'} type
 * @property {(GlassEntry | GlassPane)[]} entries
 * @property {number} x
 * @property {number} y
 * @property {number} width
 * @property {number} height
 * @property {(ctx: CanvasRenderingContext2D) => void} render
 * @property {Bounds} bounds
 * @property {(x: number, y: number) => void} shift
 * @property {(scale: number) => void} scale
 * @property {(x: number, y: number) => boolean} containsPoint
 * @property {() => Bounds[]} getAllBounds
 *
 * @typedef {GlassPaneProps & SpriteAbleFuncMap} GlassPane
 */

/**
 * @template {(GlassColor | GlassDrawCallOptions) | (GlassColor | GlassDrawCallOptionsNoMouse)} T
 * @param {T} options
 * @returns {Exclude<T, GlassColor>}
 */
const asOptions = options => {
  // @ts-expect-error
  if (typeof options === 'string') return { color: options }
  // @ts-expect-error
  if (Object.keys(options).includes('colorStops')) return { color: options }
  // @ts-expect-error
  return options
}

/**
 * @template {GlassDrawCallOptions | GlassDrawCallOptionsNoMouse} T
 * @param {Glass} glass
 * @param {T} options
 * @returns {T}
 */
const fillDefaultOptions = (glass, options) => {
  options.lineCap = options.lineCap ?? glass.defaultLineCap
  options.lineJoin = options.lineJoin ?? glass.defaultLineJoin
  return options
}

/**
 * Type guard to check if an entry has the required mouse interaction methods.
 * @param {GlassEntry} entry
 * @returns {entry is GlassEntry & { hasPoint: (x: number, y: number) => boolean, onClick: () => any }}
 */
const isClickableEntry = entry => entry.mouseMode !== 'ignore' && typeof entry.hasPoint === 'function'

/**
 * @returns {Bounds}
 */
const createBounds = () => ({
  minX: Number.POSITIVE_INFINITY,
  minY: Number.POSITIVE_INFINITY,
  maxX: Number.NEGATIVE_INFINITY,
  maxY: Number.NEGATIVE_INFINITY
})

/** Modifies the bounds in place.
 * @param {Bounds} bounds
 * @param {Bounds} other
 */
const addBounds = (bounds, other) => {
  bounds.minX = Math.min(bounds.minX, other.minX)
  bounds.minY = Math.min(bounds.minY, other.minY)
  bounds.maxX = Math.max(bounds.maxX, other.maxX)
  bounds.maxY = Math.max(bounds.maxY, other.maxY)
}

/**
 * @param {Glass} glass
 * @param {CanvasRenderingContext2D} ctx
 * @param {GlassEntry} entry
 * @param {boolean} [onlyStyle] Defaults to `false`.
 */
const ctxClose = (glass, ctx, entry, onlyStyle = false) => {
  ctx.lineCap = entry.lineCap ?? glass.defaultLineCap
  ctx.lineJoin = entry.lineJoin ?? glass.defaultLineJoin
  if (entry.shadowBlur) {
    ctx.shadowBlur = entry.shadowBlur
    ctx.shadowColor = entry.shadowColor ?? ''
  } else ctx.shadowBlur = 0
  if (entry.lineWidth) {
    ctx.strokeStyle = entry.color
    ctx.lineWidth = entry.lineWidth
    if (!onlyStyle) ctx.stroke()
  } else {
    ctx.fillStyle = entry.color
    if (!onlyStyle) ctx.fill()
  }
}

/**
 * @param {number} cx
 * @param {number} cy
 * @param {object} bounds
 * @param {number} bounds.minX
 * @param {number} bounds.minY
 * @param {number} bounds.maxX
 * @param {number} bounds.maxY
 * @param {number} rotation
 * @returns {{minX:number,minY:number,maxX:number,maxY:number}}
 */
const rotateBounds = (cx, cy, bounds, rotation) => {
  let minX = Number.POSITIVE_INFINITY
  let minY = Number.POSITIVE_INFINITY
  let maxX = Number.NEGATIVE_INFINITY
  let maxY = Number.NEGATIVE_INFINITY

  const rads = (rotation * Math.PI) / 180

  for (const point of [
    [bounds.minX, bounds.minY],
    [bounds.maxX, bounds.minY],
    [bounds.maxX, bounds.maxY],
    [bounds.minX, bounds.maxY]
  ]) {
    const x = point[0] - cx
    const y = point[1] - cy
    const rotatedX = x * Math.cos(rads) - y * Math.sin(rads)
    const rotatedY = x * Math.sin(rads) + y * Math.cos(rads)
    point[0] = rotatedX + cx
    point[1] = rotatedY + cy
    minX = Math.min(minX, point[0])
    minY = Math.min(minY, point[1])
    maxX = Math.max(maxX, point[0])
    maxY = Math.max(maxY, point[1])
  }

  return { minX, minY, maxX, maxY }
}

/**
 * @template {object | any[]} T
 * @param {T} obj
 * @returns {T}
 */
const copyObject = obj => {
  if (Array.isArray(obj)) {
    const newArr = []
    for (const value of obj) {
      newArr.push(typeof value === 'object' && value !== null ? copyObject(value) : value)
    }
    return /** @type {T} */ (newArr)
  }
  if (obj !== null && typeof obj === 'object') {
    /** @type {{ [key: string]: any }} */
    const newObj = {}
    for (const [key, value] of Object.entries(obj)) {
      newObj[key] = typeof value === 'object' && value !== null ? copyObject(value) : value
    }
    return /** @type {T} */ (newObj)
  }
  return obj
}

/**
 * @param {number} scale
 * @param {{minX:number,minY:number,maxX:number,maxY:number}} bounds
 */
const scaleBounds = (scale, bounds) => {
  bounds.minX *= scale
  bounds.minY *= scale
  bounds.maxX *= scale
  bounds.maxY *= scale
}

/**
 * @param {number} x
 * @param {number} y
 * @param {{minX:number,minY:number,maxX:number,maxY:number}} bounds
 */
const shiftBounds = (x, y, bounds) => {
  bounds.minX += x
  bounds.minY += y
  bounds.maxX += x
  bounds.maxY += y
}

/**
 * @param {number} px
 * @param {number} py
 * @param {number} ax
 * @param {number} ay
 * @param {number} radius
 * @param {number} [startAngle]
 * @param {number} [endAngle]
 * @returns {boolean}
 */
const isPointInArc = (px, py, ax, ay, radius, startAngle = 0, endAngle = 360) => {
  const translatedX = px - ax
  const translatedY = py - ay

  if (translatedX ** 2 + translatedY ** 2 > radius ** 2) return false

  if (startAngle === endAngle % 360) return true

  const pointAngle = ((Math.atan2(translatedY, translatedX) * 180) / Math.PI + 360) % 360

  startAngle = (startAngle + 270) % 360
  endAngle = (endAngle + 270) % 360

  if (startAngle > endAngle) return pointAngle >= startAngle || pointAngle <= endAngle
  return pointAngle >= startAngle && pointAngle <= endAngle
}

/**
 * @param {number} px
 * @param {number} py
 * @param {number} ax
 * @param {number} ay
 * @param {number} radiusX
 * @param {number} radiusY
 * @param {number} startAngle
 * @param {number} endAngle
 * @param {number} rotation
 * @returns {boolean}
 */
const isPointInEllipse = (px, py, ax, ay, radiusX, radiusY, startAngle, endAngle, rotation) => {
  px -= ax
  py -= ay
  const ratio = radiusX / radiusY
  const radians = (Math.PI / 180) * rotation
  const cos = Math.cos(radians)
  const sin = Math.sin(radians)
  ;[px, py] = [cos * px + sin * py, cos * py - sin * px]
  py *= ratio
  const distance = Math.sqrt(px ** 2 + py ** 2)
  if (distance > radiusX) return false
  if (startAngle === endAngle % 360) return true
  const angle = (-((Math.atan2(px, py) / Math.PI) * 180) + 360 + 180) % 360
  const normalizedStartAngle = startAngle % 360
  const normalizedEndAngle = endAngle % 360
  if (normalizedStartAngle > normalizedEndAngle) return angle >= normalizedStartAngle || angle <= normalizedEndAngle
  return angle >= normalizedStartAngle && angle <= normalizedEndAngle
}

/**
 * @param {number} px
 * @param {number} py
 * @param {number} cx
 * @param {number} cy
 * @param {number} radians
 * @returns {{ x: number, y: number }}
 */
const rotatePoint = (px, py, cx, cy, radians) => {
  const x = px - cx
  const y = py - cy
  return {
    x: Math.cos(radians) * x - Math.sin(radians) * y + cx,
    y: Math.sin(radians) * x + Math.cos(radians) * y + cy
  }
}

/**
 * @param {number} x1
 * @param {number} y1
 * @param {number} x2
 * @param {number} y2
 * @returns {number}
 */
const distanceBetweenPoints = (x1, y1, x2, y2) => Math.sqrt(Math.abs(x1 - x2) ** 2 + Math.abs(y1 - y2) ** 2)

/**
 * @param {number} px
 * @param {number} py
 * @param {number} lx1
 * @param {number} ly1
 * @param {number} lx2
 * @param {number} ly2
 * @returns {number}
 */
const distanceToLine = (px, py, lx1, ly1, lx2, ly2) => {
  const lineLengthSq = (lx2 - lx1) ** 2 + (ly2 - ly1) ** 2

  const t = ((px - lx1) * (lx2 - lx1) + (py - ly1) * (ly2 - ly1)) / lineLengthSq

  if (t < 0) return distanceBetweenPoints(px, py, lx1, ly1)

  if (t > 1) return distanceBetweenPoints(px, py, lx2, ly2)

  const closestX = lx1 + t * (lx2 - lx1)
  const closestY = ly1 + t * (ly2 - ly1)

  return distanceBetweenPoints(px, py, closestX, closestY)
}

/**
 * @param {number} px
 * @param {number} py
 * @param {number} rx
 * @param {number} ry
 * @param {number} width
 * @param {number} height
 * @param {number} radians
 * @param {'corner' | 'center'} coordinateMode
 * @returns {boolean}
 */
const isPointInRect = (px, py, rx, ry, width, height, radians, coordinateMode) => {
  const x = px - rx
  const y = py - ry
  const rotatedX = x * Math.cos(-radians) - y * Math.sin(-radians)
  const rotatedY = x * Math.sin(-radians) + y * Math.cos(-radians)
  px = rotatedX + x
  py = rotatedY + y

  return coordinateMode === 'corner'
    ? px >= x && px <= x + width && py >= y && py <= y + height
    : px >= x - width / 2 && px <= x + width / 2 && py >= y - height / 2 && py <= y + height / 2
}

/**
 * @class
 */
export class Glass {
  /** @type {Glass} */
  instance

  /** @param {HTMLCanvasElement} canvas */
  constructor(canvas) {
    this.instance = this
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    if (this.ctx === null) throw new Error('Error getting ctx')
    requestAnimationFrame(this.render)
    canvas.addEventListener('click', event => this._clickHandler(event))
  }

  /** The mode used the canvas's width and height.
   * - `'fit'`: The canvas's size will adjust to fit its parent element.
   * - `'manual'`: The canvas's size will not adjust, but manual adjustments to the size will still be used.
   * @type {'fit' | 'manual'}
   */
  canvasMode = 'fit'

  /** The mode used for the viewport's scale and position.
   * - `'auto'`: The viewport will scale to fit all the content drawn.
   * - `'manual'`: The viewport's scale and position can be controlled manually using the `viewportWidth`, `viewportHeight`, `viewportX` and `viewportY` properties.
   * @type {'auto' | 'manual'}
   */
  viewportMode = 'auto'

  /** @type {number} */
  viewportWidth = 100

  /** @type {number} */
  viewportHeight = 100

  /** The center of the viewport.
   * @type {number}
   */
  viewportX = 0

  /** The center of the viewport.
   * @type {number}
   */
  viewportY = 0

  /**
   * - `'auto'`: Renders every animation frame, based off the `window.requestAnimationFrame()` function.
   * - `'manual'`: Only renders when `render()` is called.
   * @type {'auto' | 'manual'}
   */
  renderMode = 'auto'

  /**
   * @typedef {'beforeRender' | 'afterRender'} GlassEvent
   */

  /**
   * @type {Record<GlassEvent, ((event?:object|undefined) => any)[]>}
   */
  _listeners = {
    beforeRender: [],
    afterRender: []
  }

  /**
   * Adds a callback to be run when the event of type is called, callbacks are run in the order they were added, use `off(type, listener)` to remove.
   * The types are as follows:
   * - `beforeRender`: Is the first thing to run in the render function, it is suggested you call most of draw calls here.
   * @param {GlassEvent} type
   * @param {(event:object|undefined)=>any} listener
   */
  on = (type, listener) => this._listeners[type].push(listener)

  /**
   * Removes the last instance of the callback from the list of callbacks to be run when the event of type is called, if no callback matches nothing happens.
   * @param {GlassEvent} type
   * @param {(event:object|undefined)=>any} listener
   */
  off = (type, listener) =>
    this._listeners[type].includes(listener) &&
    this._listeners[type].splice(this._listeners[type].lastIndexOf(listener), 1)

  /** @type {String} */
  backgroundColor = '#000'
  /** @type {String} */
  outsideColor = '#fff'

  /** @type {GlassEntry[]} */
  _renderStack = []

  /** @type {GlassPane[]} */
  _panes = []

  /**
   * @template {SpriteAbleFunc} F
   * @param {GlassPane} pane
   * @param {F} func
   * @returns {F}
   */
  _wrapSpriteAbleFuncForPane(pane, func) {
    /**
     * @param {Parameters<F>[0]} shapeDefinition
     * @param {Exclude<Parameters<F>[1],GlassColor>} options
     * @returns {ReturnType<F>}
     */
    const wrapped = (shapeDefinition, options) => {
      const startLength = this._renderStack.length
      // @ts-expect-error
      const result = /** @type {ReturnType<F>} */ (func.bind(this)(shapeDefinition, options))
      const addedEntries = this._renderStack.splice(startLength)
      pane.entries.push(...addedEntries)
      return result
    }
    // @ts-expect-error
    return wrapped.bind(this)
  }

  /**
   * @param {number} x
   * @param {number} y
   * @param {number} width
   * @param {number} height
   * @returns {GlassPane}
   */
  createPane(x, y, width, height) {
    /** @type {GlassPane} */
    // @ts-expect-error
    const pane = {
      type: 'pane',
      x,
      y,
      width,
      height,
      bounds: { minX: x, minY: y, maxX: x + width, maxY: y + height },
      entries: [],
      getAllBounds() {
        return this.entries.flatMap(entry => {
          if (entry.type === 'pane') return entry.getAllBounds()
          const bounds = entry.bounds
          console.log(bounds)
          return bounds
        })
      },
      containsPoint(x, y) {
        return isPointInRect(x, y, this.x, this.y, this.width, this.height, 0, 'corner')
      },
      shift(x, y) {
        this.x += x
        this.y += y
        shiftBounds(x, y, this.bounds)
      },
      scale(scale) {
        this.x *= scale
        this.y *= scale
        this.width *= scale
        this.height *= scale
        scaleBounds(scale, this.bounds)
      },
      render(ctx) {
        const bounds = createBounds()
        for (const entry of this.entries) addBounds(bounds, entry.bounds)

        const scale = Math.min(this.width / (bounds.maxX - bounds.minX), this.height / (bounds.maxY - bounds.minY))

        for (const entry of this.entries) {
          entry.shift(-bounds.minX, -bounds.minY)
          entry.scale(scale)
          entry.shift(this.x, this.y)
          entry.render(ctx)
        }
        this.entries.splice(0)
      }
    }
    for (const key of /** @type {(keyof SpriteAbleFuncNames)[]} */ ([
      'rect',
      'arc',
      'ellipse',
      'triangle',
      'text',
      'line'
    ]) /** @ts-expect-error */)
      pane[key] = this._wrapSpriteAbleFuncForPane(pane, this[key])
    this.on('beforeRender', () => {
      pane.x = x
      pane.y = y
      pane.width = width
      pane.height = height
      pane.bounds.minX = x
      pane.bounds.minY = y
      pane.bounds.maxX = x + width
      pane.bounds.maxY = y + height
    })
    this._panes.push(pane)
    return pane
  }

  _lastSize = { width: 0, height: 0 }

  /**
   * @type {{renderStack:GlassEntry[],canvasWidth:number,canvasHeight:number}}
   */
  _lastRender = { renderStack: [], canvasWidth: 0, canvasHeight: 0 }

  /**
   * @param {{x:number,y:number}} event
   */
  _clickHandler(event) {
    const stack = []
    const toStack = [...this._lastRender.renderStack].sort(() => -1)
    while (toStack.length) {
      const layer = toStack.reduce((prev, entry) => Math.max(prev, entry.layer ?? 0), -Infinity)
      for (let i = 0; i < toStack.length; i++) {
        const entry = toStack[i]
        if ((entry.layer ?? 0) === layer) {
          stack.push(entry)
          toStack.splice(i, 1)
          i--
        }
      }
    }
    const x = event.x
    const y = event.y
    for (const entry of stack.filter(entry => isClickableEntry(entry))) {
      if (
        x >= entry.bounds.minX &&
        x <= entry.bounds.maxX &&
        y >= entry.bounds.minY &&
        y <= entry.bounds.maxY &&
        entry.hasPoint(x, y) &&
        entry.onClick
      ) {
        entry.onClick()
        if (entry.mouseMode !== 'passthrough') break
      }
    }
  }

  /** @type {boolean} Shows the bounding box of everything rendered. */
  showBounds = false

  /** @type {{color: Color, lineWidth: number}} */
  showBoundsOptions = {
    color: Color.fromHex('0f0'),
    lineWidth: 2.5
  }

  /** @type {boolean} Creates an overlay of a grid where each cell is colored based on how many objects can be clicked at that location. */
  showAreas = false

  /** @type {{hitColor: Color, hitCountForMaxColor: number, defaultColor: Color, targetCells: number}} */
  showAreasOptions = {
    /** @type {Color} */
    hitColor: Color.fromHex('0f0'),
    /** @type {number} */
    hitCountForMaxColor: 10,
    /** @type {Color} */
    defaultColor: Color.fromHex('f00'),
    /** @type {number} */
    targetCells: 10_000
  }

  showPanes = false

  showPanesOptions = {
    color: Color.fromHex('f00'),
    lineWidth: 2.5
  }

  /** @type {'ignore'|'passthrough'|'consume'} ignore lets the click through without effect, `'passthrough'` lets the click through while still triggering click events, `'consume'` triggers click events and does not let the click through. */
  defaultMouseMode = 'consume'

  /** @type {CanvasRenderingContext2D['lineCap']} */
  defaultLineCap = 'butt'

  /** @type {CanvasRenderingContext2D['lineJoin']} */
  defaultLineJoin = 'miter'

  render = (() => {
    for (const sprite of this._sprites) sprite.func(sprite.shapeDefinition, sprite.options)

    const canvas = this.canvas
    /** @type {CanvasRenderingContext2D} */
    const ctx = this.ctx

    if (this.canvasMode === 'fit') {
      const parentElement = canvas.parentElement
      if (parentElement === null) throw new Error('Cannot get canvas parent')
      const parentSize = parentElement.getBoundingClientRect()
      canvas.style.width = `${parentSize.width}px`
      canvas.style.height = `${parentSize.height}px`
      canvas.width = parentSize.width
      canvas.height = parentSize.height
    }

    const renderStack = this._renderStack
    const panes = this._panes

    if (canvas.width !== this._lastSize.width || canvas.height !== this._lastSize.height) {
      this._lastSize.width = canvas.width
      this._lastSize.height = canvas.height
    }

    for (const listener of this._listeners.beforeRender)
      listener({
        canvas,
        ctx,
        renderStack,
        canvasWidth: canvas.width,
        canvasHeight: canvas.height
      })

    // If the renderStack is empty trying to render will crash…
    if (this._renderStack.length) {
      if (this.viewportMode === 'auto') {
        let minX = Number.POSITIVE_INFINITY
        let minY = Number.POSITIVE_INFINITY
        let maxX = Number.NEGATIVE_INFINITY
        let maxY = Number.NEGATIVE_INFINITY
        for (const entry of renderStack) {
          const bounds = entry.bounds
          minX = Math.min(minX, bounds.minX)
          minY = Math.min(minY, bounds.minY)
          maxX = Math.max(maxX, bounds.maxX)
          maxY = Math.max(maxY, bounds.maxY)
        }
        for (const pane of panes) {
          const bounds = pane.bounds
          minX = Math.min(minX, bounds.minX)
          minY = Math.min(minY, bounds.minY)
          maxX = Math.max(maxX, bounds.maxX)
          maxY = Math.max(maxY, bounds.maxY)
        }
        if (Number.isNaN(minX + minY + maxX + maxY)) throw new Error('Invalid bounds on renderstack item.')
        if (minX === Number.POSITIVE_INFINITY) minX = minY = maxX = maxY = 0
        this.viewportX = (minX + maxX) / 2
        this.viewportY = (minY + maxY) / 2
        this.viewportWidth = maxX - minX
        this.viewportHeight = maxY - minY
      }

      renderStack.sort((a, b) => (a.layer ?? 0) - (b.layer ?? 0))
      const scale = Math.min(canvas.width / this.viewportWidth, canvas.height / this.viewportHeight)
      const shiftX = this.viewportWidth / 2 - this.viewportX
      const shiftY = this.viewportHeight / 2 - this.viewportY

      for (const entry of renderStack) entry.shift(shiftX, shiftY)
      for (const pane of panes) pane.shift(shiftX, shiftY)

      for (const entry of renderStack) entry.scale(scale)
      for (const pane of panes) pane.scale(scale)

      const offsetX = (canvas.width - this.viewportWidth * scale) / 2
      const offsetY = (canvas.height - this.viewportHeight * scale) / 2

      ctx.fillStyle = this.backgroundColor
      ctx.fillRect(offsetX, offsetY, this.viewportWidth * scale, this.viewportHeight * scale)
      for (const entry of renderStack) {
        if (typeof entry.color === 'object' && entry.color !== null && 'type' in entry.color) {
          const color = entry.color
          let grad
          if (color.type === 'linear')
            grad = ctx.createLinearGradient(
              (color.x0 + shiftX) * scale + offsetX,
              (color.y0 + shiftY) * scale + offsetY,
              (color.x1 + shiftX) * scale + offsetX,
              (color.y1 + shiftY) * scale + offsetY
            )
          else if (color.type === 'radial')
            grad = ctx.createRadialGradient(
              (color.x0 + shiftX) * scale + offsetX,
              (color.y0 + shiftY) * scale + offsetY,
              color.r0 * scale,
              (color.x1 + shiftX) * scale + offsetX,
              (color.y1 + shiftY) * scale + offsetY,
              color.r1 * scale
            )
          else if (color.type === 'conic')
            grad = ctx.createConicGradient(
              color.startAngle,
              (color.x + shiftX) * scale + offsetX,
              (color.y + shiftY) * scale + offsetY
            )
          else throw new TypeError('Invalid gradient type used for color')

          for (const stop of color.colorStops) grad.addColorStop(stop.t, stop.color)

          entry.color = grad
        }
        entry.shift(offsetX, offsetY)
        entry.render(ctx)
      }
      for (const pane of panes) {
        pane.shift(offsetX, offsetY)
        pane.render(ctx)
      }
      ctx.shadowBlur = 0
      ctx.fillStyle = this.outsideColor
      ctx.fillRect(0, 0, offsetX, canvas.height)
      ctx.fillRect(0, 0, canvas.width, offsetY)
      ctx.fillRect(canvas.width - offsetX, 0, offsetX, canvas.height)
      ctx.fillRect(0, canvas.height - offsetY, canvas.width, offsetY)
      for (const listener of this._listeners.afterRender)
        listener({
          canvas,
          ctx,
          renderStack,
          scale,
          shiftX,
          shiftY,
          canvasWidth: canvas.width,
          canvasHeight: canvas.height
        })

      this._lastRender = copyObject({
        viewportX: this.viewportX,
        viewportY: this.viewportY,
        viewportWidth: this.viewportWidth,
        viewportHeight: this.viewportHeight,
        canvasWidth: canvas.width,
        canvasHeight: canvas.height,
        offsetX,
        offsetY,
        renderStack
      })

      if (this.showAreas) {
        const cellSize = Math.max(
          1,
          Math.floor(Math.sqrt((canvas.width * canvas.height) / this.showAreasOptions.targetCells))
        )
        const cells = new Array(Math.ceil(canvas.width / cellSize))
          .fill(0)
          .map(() => new Array(Math.ceil(canvas.height / cellSize)).fill(0))
        for (let x = 0; x < canvas.width; x += cellSize)
          for (let y = 0; y < canvas.height; y += cellSize) {
            const lastRender = this._lastRender
            x = (x * lastRender.canvasWidth) / this.canvas.width
            y = (y * lastRender.canvasHeight) / this.canvas.height
            for (const entry of renderStack.filter(entry => isClickableEntry(entry))) {
              if (
                x >= entry.bounds.minX &&
                x <= entry.bounds.maxX &&
                y >= entry.bounds.minY &&
                y <= entry.bounds.maxY &&
                entry.hasPoint(x, y)
              ) {
                cells[x / cellSize][y / cellSize]++
              }
            }
          }
        for (let x = 0; x < cells.length; x++)
          for (let y = 0; y < cells[0].length; y++) {
            ctx.fillStyle = cells[x][y] ? `rgb(0,255,0,${cells[x][y] / 1})` : '#f003'
            ctx.fillStyle = this.showAreasOptions.defaultColor.lerp(
              this.showAreasOptions.hitColor,
              Math.min(cells[x][y] / this.showAreasOptions.hitCountForMaxColor, 1)
            ).hex
            ctx.fillRect(x * cellSize - cellSize / 2, y * cellSize - cellSize / 2, cellSize, cellSize)
          }
      }

      if (this.showBounds) {
        ctx.strokeStyle = this.showBoundsOptions.color.hex
        ctx.lineWidth = this.showBoundsOptions.lineWidth
        for (const entry of renderStack) {
          if (entry.debug?.hideBounds) continue
          ctx.beginPath()
          ctx.rect(
            entry.bounds.minX,
            entry.bounds.minY,
            entry.bounds.maxX - entry.bounds.minX,
            entry.bounds.maxY - entry.bounds.minY
          )
          ctx.stroke()
        }
        for (const pane of panes)
          for (const bounds of pane.getAllBounds()) {
            ctx.beginPath()
            ctx.rect(bounds.minX, bounds.minY, bounds.maxX - bounds.minX, bounds.maxY - bounds.minY)
            ctx.stroke()
          }
      }

      if (this.showPanes) {
        ctx.strokeStyle = this.showPanesOptions.color.hex
        ctx.lineWidth = this.showPanesOptions.lineWidth
        for (const pane of panes) {
          ctx.beginPath()
          ctx.rect(pane.x, pane.y, pane.width, pane.height)
          ctx.stroke()
        }
      }

      this._renderStack.splice(0)
    }

    if (this.renderMode === 'auto') requestAnimationFrame(this.render.bind(this))
  }).bind(this)

  /**
   * @type {{ func: (shapeDefinition: any, options: GlassDrawCallOptions) => any, shapeDefinition: any, options: GlassDrawCallOptions, remove: () => void }[]}
   */
  _sprites = []

  clearSprite() {
    this._sprites.splice(0, this._sprites.length)
  }

  /**
   * @template {SpriteAbleFunc} F
   * @param {F} func
   * @param {Parameters<F>[0]} shapeDefinition
   * @param {Exclude<Parameters<F>[1], GlassColor>} options
   * @returns {Sprite<F>}
   */
  createSprite(func, shapeDefinition, options) {
    const sprite = {
      func: /** @type {F} */ (func.bind(this)),
      shapeDefinition,
      options,
      // @ts-expect-error
      remove: () => void this._sprites.splice(this._sprites.indexOf(sprite), 1)
    }
    // @ts-expect-error
    this._sprites.push(sprite)
    return sprite
  }

  /**
   * @param {number} x0
   * @param {number} y0
   * @param {number} x1
   * @param {number} y1
   * @returns {GlassColorGradient}
   */
  createLinearGradient = (x0, y0, x1, y1) => ({
    type: 'linear',
    x0,
    y0,
    x1,
    y1,
    colorStops: [],
    /**
     * @param {number} t
     * @param {string} color
     * @returns {GlassColorGradientBase}
     */
    addColorStop(t, color) {
      this.colorStops.push({ t, color })
      this.colorStops.sort((a, b) => a.t - b.t)
      return this
    }
  })

  /**
   * @param {number} x0
   * @param {number} y0
   * @param {number} r0
   * @param {number} x1
   * @param {number} y1
   * @param {number} r1
   * @returns {GlassColorGradient}
   */
  createRadialGradient = (x0, y0, r0, x1, y1, r1) => ({
    type: 'radial',
    x0,
    y0,
    r0,
    x1,
    y1,
    r1,
    colorStops: [],
    /**
     * @param {number} t
     * @param {string} color
     * @returns {GlassColorGradientBase}
     */
    addColorStop(t, color) {
      this.colorStops.push({ t, color })
      this.colorStops.sort((a, b) => a.t - b.t)
      return this
    }
  })

  /**
   * @param {number} startAngle
   * @param {number} x
   * @param {number} y
   * @returns {GlassColorGradient}
   */
  createConicGradient = (startAngle, x, y) => ({
    type: 'conic',
    startAngle,
    x,
    y,
    colorStops: [],
    /**
     * @param {number} t
     * @param {string} color
     * @returns {GlassColorGradientBase}
     */
    addColorStop(t, color) {
      this.colorStops.push({ t, color })
      this.colorStops.sort((a, b) => a.t - b.t)
      return this
    }
  })

  /**
   * @param {object} shapeDefinition
   * @param {number} shapeDefinition.x
   * @param {number} shapeDefinition.y
   * @param {number} shapeDefinition.width
   * @param {number} shapeDefinition.height
   * @param {number} [shapeDefinition.rotation] In degrees, clockwise with `0` being up, defaults to `0`.
   * @param {'corner' | 'center'} [shapeDefinition.coordinateMode] What part of the rect the x/y is, `'corner'` means top left corner, defaults to `'corner'`.
   * @param {GlassDrawCallOptions | GlassColor} options
   * @param {any} [tags]
   * @return {GlassEntryRect}
   */
  rect(shapeDefinition, options, ...tags) {
    const instance = this
    options = asOptions(options)
    fillDefaultOptions(this, options)
    shapeDefinition.rotation = (((shapeDefinition.rotation ?? 0) % 360) + 360) % 360
    shapeDefinition.coordinateMode = shapeDefinition.coordinateMode ?? 'corner'
    options.lineWidth = options.lineWidth ?? 0
    options.mouseMode = options.mouseMode ?? this.defaultMouseMode

    /** @type {GlassEntryRect} */
    const entry = {
      type: 'rect',
      ...shapeDefinition,
      rotation: shapeDefinition.rotation,
      coordinateMode: shapeDefinition.coordinateMode,
      ...options,
      lineWidth: options.lineWidth,
      mouseMode: options.mouseMode,
      tags,
      bounds: (() => {
        let minX = Number.POSITIVE_INFINITY
        let minY = Number.POSITIVE_INFINITY
        let maxX = Number.NEGATIVE_INFINITY
        let maxY = Number.NEGATIVE_INFINITY
        const points =
          shapeDefinition.coordinateMode === 'corner'
            ? [
                [shapeDefinition.x, shapeDefinition.y],
                [shapeDefinition.x + shapeDefinition.width, shapeDefinition.y],
                [shapeDefinition.x + shapeDefinition.width, shapeDefinition.y + shapeDefinition.height],
                [shapeDefinition.x, shapeDefinition.y + shapeDefinition.height]
              ]
            : [
                [shapeDefinition.x - shapeDefinition.width / 2, shapeDefinition.y - shapeDefinition.height / 2],
                [shapeDefinition.x + shapeDefinition.width / 2, shapeDefinition.y - shapeDefinition.height / 2],
                [shapeDefinition.x + shapeDefinition.width / 2, shapeDefinition.y + shapeDefinition.height / 2],
                [shapeDefinition.x - shapeDefinition.width / 2, shapeDefinition.y + shapeDefinition.height / 2]
              ]

        for (const point of points) {
          const x = point[0] - shapeDefinition.x
          const y = point[1] - shapeDefinition.y
          const rotatedX =
            x * Math.cos((shapeDefinition.rotation * Math.PI) / 180) -
            y * Math.sin((shapeDefinition.rotation * Math.PI) / 180)
          const rotatedY =
            x * Math.sin((shapeDefinition.rotation * Math.PI) / 180) +
            y * Math.cos((shapeDefinition.rotation * Math.PI) / 180)
          point[0] = rotatedX + shapeDefinition.x
          point[1] = rotatedY + shapeDefinition.y
          minX = Math.min(minX, point[0])
          minY = Math.min(minY, point[1])
          maxX = Math.max(maxX, point[0])
          maxY = Math.max(maxY, point[1])
        }
        return {
          minX: minX - options.lineWidth / 2,
          minY: minY - options.lineWidth / 2,
          maxX: maxX + options.lineWidth / 2,
          maxY: maxY + options.lineWidth / 2
        }
      })(),
      /**
       * @param {number} px
       * @param {number} py
       * @returns {boolean}
       */
      hasPoint(px, py) {
        return isPointInRect(
          px,
          py,
          this.x,
          this.y,
          this.width,
          this.height,
          (this.rotation * Math.PI) / 180,
          this.coordinateMode
        )
      },
      /**
       * @param {number} scale
       */
      scale(scale) {
        this.x *= scale
        this.y *= scale
        this.width *= scale
        this.height *= scale
        this.lineWidth *= scale
        scaleBounds(scale, this.bounds)
        if (options.shadowBlur) options.shadowBlur *= scale
      },
      /**
       * @param {number} x
       * @param {number} y
       */
      shift(x, y) {
        this.x += x
        this.y += y
        shiftBounds(x, y, this.bounds)
      },
      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        ctx.beginPath()
        const points =
          this.coordinateMode === 'corner'
            ? [
                [this.x, this.y],
                [this.x + this.width, this.y],
                [this.x + this.width, this.y + this.height],
                [this.x, this.y + this.height]
              ]
            : [
                [this.x - this.width / 2, this.y - this.height / 2],
                [this.x + this.width / 2, this.y - this.height / 2],
                [this.x + this.width / 2, this.y + this.height / 2],
                [this.x - this.width / 2, this.y + this.height / 2]
              ]

        for (const point of points) {
          const x = point[0] - this.x
          const y = point[1] - this.y
          const rotatedX = x * Math.cos((this.rotation * Math.PI) / 180) - y * Math.sin((this.rotation * Math.PI) / 180)
          const rotatedY = x * Math.sin((this.rotation * Math.PI) / 180) + y * Math.cos((this.rotation * Math.PI) / 180)
          point[0] = rotatedX + this.x
          point[1] = rotatedY + this.y
        }

        ctx.moveTo(points[0][0], points[0][1])
        ctx.lineTo(points[1][0], points[1][1])
        ctx.lineTo(points[2][0], points[2][1])
        ctx.lineTo(points[3][0], points[3][1])
        ctx.lineTo(points[0][0], points[0][1])
        ctxClose(instance, ctx, this)
      }
    }
    this._renderStack.push(entry)
    return entry
  }

  /**
   * @param {object} shapeDefinition
   * @param {number} shapeDefinition.x
   * @param {number} shapeDefinition.y
   * @param {number} shapeDefinition.radius
   * @param {number} [shapeDefinition.rotation] (this property exists only for continuity reasons, and is just added to startAngle / endAngle then set back to 0) In degrees, clockwise with `0` being up, defaults to `0`.
   * @param {number} [shapeDefinition.startAngle] In degrees, clockwise with `0` being up, defaults to `0`.
   * @param {number} [shapeDefinition.endAngle] In degrees, clockwise with `0` being up, defaults to `0`.
   * @param {GlassDrawCallOptions | GlassColor} options
   * @param {any} [tags]
   * @return {GlassEntryArc}
   */
  arc(shapeDefinition, options, ...tags) {
    const instance = this
    options = asOptions(options)
    fillDefaultOptions(this, options)
    shapeDefinition.rotation = (((shapeDefinition.rotation ?? 0) % 360) + 360) % 360
    shapeDefinition.startAngle = ((((shapeDefinition.startAngle ?? 0) + shapeDefinition.rotation) % 360) + 360) % 360
    shapeDefinition.endAngle = ((((shapeDefinition.endAngle ?? 0) + shapeDefinition.rotation) % 360) + 360) % 360
    shapeDefinition.rotation = 0
    if (shapeDefinition.startAngle === shapeDefinition.endAngle) {
      shapeDefinition.startAngle = 0
      shapeDefinition.endAngle = 360
    }
    options.mouseMode = options.mouseMode ?? this.defaultMouseMode
    options.lineWidth = options.lineWidth ?? 0
    /** @type {GlassEntryArc} */
    const entry = {
      type: 'arc',
      ...shapeDefinition,
      rotation: shapeDefinition.rotation,
      startAngle: shapeDefinition.startAngle,
      endAngle: shapeDefinition.endAngle,
      ...options,
      lineWidth: options.lineWidth,
      mouseMode: options.mouseMode,
      tags,
      bounds: (() => {
        let minX = Number.POSITIVE_INFINITY
        let minY = Number.POSITIVE_INFINITY
        let maxX = Number.NEGATIVE_INFINITY
        let maxY = Number.NEGATIVE_INFINITY

        for (const angle of [0, 90, 180, 270, shapeDefinition.startAngle, shapeDefinition.endAngle].filter(
          (value, index, arr) => arr.indexOf(value) === index
        )) {
          if (shapeDefinition.startAngle > shapeDefinition.endAngle) {
            if (angle < shapeDefinition.startAngle && angle > shapeDefinition.endAngle) continue
          } else if (angle < shapeDefinition.startAngle || angle > shapeDefinition.endAngle) continue
          const px = Math.sin((angle * Math.PI) / 180) * shapeDefinition.radius + shapeDefinition.x
          const py = -Math.cos((angle * Math.PI) / 180) * shapeDefinition.radius + shapeDefinition.y
          minX = Math.min(minX, px)
          minY = Math.min(minY, py)
          maxX = Math.max(maxX, px)
          maxY = Math.max(maxY, py)
        }

        minX -= options.lineWidth / 2
        minY -= options.lineWidth / 2
        maxX += options.lineWidth / 2
        maxY += options.lineWidth / 2

        return {
          minX,
          minY,
          maxX,
          maxY
        }
      })(),
      /**
       * @param {number} px
       * @param {number} py
       * @returns {boolean}
       */
      hasPoint(px, py) {
        if (this.radius === undefined) throw new TypeError('Missing radius')
        return isPointInArc(px, py, this.x, this.y, this.radius, this.startAngle, this.endAngle)
      },
      /**
       * @param {number} scale
       */
      scale(scale) {
        if (this.radius === undefined) throw new TypeError('Missing radius')

        this.x *= scale
        this.y *= scale
        this.radius *= scale
        this.lineWidth *= scale
        scaleBounds(scale, this.bounds)
        if (this.shadowBlur) this.shadowBlur *= scale
      },
      /**
       * @param {number} x
       * @param {number} y
       */
      shift(x, y) {
        this.x += x
        this.y += y
        shiftBounds(x, y, this.bounds)
      },
      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        ctx.beginPath()
        ctx.arc(
          this.x,
          this.y,
          this.radius,
          ((this.startAngle + 270) * Math.PI) / 180,
          ((this.endAngle + 270) * Math.PI) / 180
        )
        ctxClose(instance, ctx, this)
      }
    }
    this._renderStack.push(entry)
    return entry
  }

  /**
   * @param {object} shapeDefinition
   * @param {number} shapeDefinition.x
   * @param {number} shapeDefinition.y
   * @param {number} shapeDefinition.radiusX
   * @param {number} shapeDefinition.radiusY
   * @param {number} [shapeDefinition.rotation] In degrees, clockwise with `0` being up, defaults to `0`.
   * @param {number} [shapeDefinition.startAngle] In degrees, clockwise with `0` being up, defaults to `0`.
   * @param {number} [shapeDefinition.endAngle] In degrees, clockwise with `0` being up, defaults to `0`.
   * @param {GlassDrawCallOptions | GlassColor} options
   * @param {any} [tags]
   * @return {GlassEntryEllipse}
   */
  ellipse(shapeDefinition, options, ...tags) {
    const instance = this
    options = asOptions(options)
    fillDefaultOptions(this, options)
    shapeDefinition.rotation = (((shapeDefinition.rotation ?? 0) % 360) + 360) % 360
    shapeDefinition.startAngle = (((shapeDefinition.startAngle ?? 0) % 360) + 360) % 360
    shapeDefinition.endAngle = (((shapeDefinition.endAngle ?? 0) % 360) + 360) % 360
    if (shapeDefinition.startAngle === shapeDefinition.endAngle) {
      shapeDefinition.startAngle = 0
      shapeDefinition.endAngle = 360
    }
    options.lineWidth = options.lineWidth ?? 0
    options.mouseMode = options.mouseMode ?? this.defaultMouseMode

    /** @type {GlassEntryEllipse} */
    const obj = {
      type: 'ellipse',
      ...shapeDefinition,
      rotation: shapeDefinition.rotation,
      startAngle: shapeDefinition.startAngle,
      endAngle: shapeDefinition.endAngle,
      ...options,
      lineWidth: options.lineWidth,
      mouseMode: options.mouseMode,
      tags,
      bounds: (() => {
        let minX = Number.POSITIVE_INFINITY
        let minY = Number.POSITIVE_INFINITY
        let maxX = Number.NEGATIVE_INFINITY
        let maxY = Number.NEGATIVE_INFINITY

        const radians = (shapeDefinition.rotation * Math.PI) / 180
        const shiftedStartAngle = (shapeDefinition.startAngle + 270) % 360
        const shiftedEndAngle = (shapeDefinition.endAngle + 270) % 360
        const angles = [shiftedStartAngle, shiftedEndAngle]

        const x1 = Math.cos(radians) * shapeDefinition.radiusX
        const x2 = -Math.sin(radians) * shapeDefinition.radiusY
        const xa = Math.atan2(x2, x1)
        angles.push(((xa * 180) / Math.PI + 360) % 360, ((xa * 180) / Math.PI + 180) % 360)
        const y1 = Math.sin(radians) * shapeDefinition.radiusX
        const y2 = Math.cos(radians) * shapeDefinition.radiusY
        const ya = Math.atan2(y2, y1)
        angles.push(((ya * 180) / Math.PI + 360) % 360, ((ya * 180) / Math.PI + 180) % 360)

        for (const angle of angles.filter((value, index, arr) => arr.indexOf(value) === index)) {
          if (shiftedStartAngle !== shiftedEndAngle) {
            if (shiftedStartAngle > shiftedEndAngle) {
              if (angle < shiftedStartAngle && angle > shiftedEndAngle) continue
            } else if (angle < shiftedStartAngle || angle > shiftedEndAngle) continue
          }
          let px = Math.cos((angle * Math.PI) / 180) * shapeDefinition.radiusX
          let py = Math.sin((angle * Math.PI) / 180) * shapeDefinition.radiusY
          {
            const cos = Math.cos((shapeDefinition.rotation * Math.PI) / 180)
            const sin = -Math.sin((shapeDefinition.rotation * Math.PI) / 180)
            ;[px, py] = [cos * px + sin * py, cos * py - sin * px]
          }
          px += shapeDefinition.x
          py += shapeDefinition.y

          minX = Math.min(minX, px)
          minY = Math.min(minY, py)
          maxX = Math.max(maxX, px)
          maxY = Math.max(maxY, py)
        }
        minX -= options.lineWidth / 2
        minY -= options.lineWidth / 2
        maxX += options.lineWidth / 2
        maxY += options.lineWidth / 2

        return {
          minX,
          minY,
          maxX,
          maxY
        }
      })(),
      /**
       * @param {number} px
       * @param {number} py
       * @returns {boolean}
       */
      hasPoint(px, py) {
        return isPointInEllipse(
          px,
          py,
          this.x,
          this.y,
          this.radiusX,
          this.radiusY,
          this.startAngle,
          this.endAngle,
          this.rotation
        )
      },
      /**
       * @param {number} scale
       */
      scale(scale) {
        this.x *= scale
        this.y *= scale
        this.radiusX *= scale
        this.radiusY *= scale
        this.lineWidth *= scale
        scaleBounds(scale, this.bounds)
        if (options.shadowBlur) options.shadowBlur *= scale
      },
      /**
       * @param {number} x
       * @param {number} y
       */
      shift(x, y) {
        this.x += x
        this.y += y
        shiftBounds(x, y, this.bounds)
      },
      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        ctx.beginPath()
        ctx.ellipse(
          this.x,
          this.y,
          this.radiusX,
          this.radiusY,
          (this.rotation * Math.PI) / 180,
          ((this.startAngle + 270) * Math.PI) / 180,
          ((this.endAngle + 270) * Math.PI) / 180
        )
        ctxClose(instance, ctx, this)
      }
    }
    this._renderStack.push(obj)
    return obj
  }

  /**
   * @param {object} shapeDefinition
   * @param {number} shapeDefinition.x
   * @param {number} shapeDefinition.y
   * @param {string} shapeDefinition.text
   * @param {'top'|'middle'|'bottom'} [shapeDefinition.baseline] Defaults to `'bottom'`.
   * @param {'left'|'center'|'right'} [shapeDefinition.alignment] Defaults to `'left'`.
   * @param {string} [shapeDefinition.font] Defaults to `'Arial'`.
   * @param {number} shapeDefinition.size
   * @param {number} [shapeDefinition.rotation] In degrees, clockwise with `0` being up, defaults to `0`.
   * @param {number} [shapeDefinition.maxWidth] Defaults to none.
   * @param {number} [shapeDefinition.maxHeight] When used with maxWidth the text will try to fit in the box defined with x, y, maxWidth, and maxHeight.
   * @param {boolean} [shapeDefinition.allowWordSplitting] Only takes affect if maxWidth and maxHeight are defined, and the text cannot fit in the box at the given size.
   * @param {GlassDrawCallOptionsNoMouse | GlassColor} options
   * @param {any} [tags]
   * @return {GlassEntryText}
   */
  text(shapeDefinition, options, ...tags) {
    const instance = this
    options = asOptions(options)
    fillDefaultOptions(this, options)
    options.lineWidth = options.lineWidth ?? 0
    shapeDefinition.text = String(shapeDefinition.text)
    shapeDefinition.baseline = shapeDefinition.baseline ?? 'bottom'
    shapeDefinition.alignment = shapeDefinition.alignment ?? 'left'
    shapeDefinition.font = shapeDefinition.font ?? 'Arial'
    shapeDefinition.rotation = shapeDefinition.rotation ?? 0
    this.ctx.font = `${shapeDefinition.size}px ${shapeDefinition.font}`

    if (shapeDefinition.maxHeight && shapeDefinition.maxWidth === 0)
      throw new Error('Setting maxHeight without maxWidth does nothing.')

    /** @type {Bounds | undefined} */
    let bounds

    /** @type {string[]} */
    const lines = []
    if (shapeDefinition.maxWidth && shapeDefinition.maxHeight) {
      bounds = createBounds()
      bounds.minX = 0
      bounds.minY = 0

      let parts = shapeDefinition.text.split(' ')
      let current = ''
      let loops = 0
      let canSplitWords = false
      while (loops < 1_000_000) {
        loops++

        let next
        if (canSplitWords) next = current + parts[0]
        else next = current.length ? `${current} ${parts[0]}` : parts[0]
        let width = this.ctx.measureText(next).width
        if (canSplitWords && parts.length > 1 && parts[1] !== ' ') width = this.ctx.measureText(next + '-').width
        if (width > shapeDefinition.maxWidth && current.length) {
          if (canSplitWords && current[current.length - 1] !== ' ' && parts[0] !== ' ') current += '-'
          lines.push(current)
          bounds.maxX = Math.max(bounds.maxX, this.ctx.measureText(current).width)
          current = ''
        } else {
          parts.splice(0, 1)
          current = next
          if (current === ' ') current = ''

          if (!parts.length) {
            lines.push(current)
            bounds.maxX = Math.max(bounds.maxX, width)

            if (lines.length * shapeDefinition.size > shapeDefinition.maxHeight) {
              if (canSplitWords || shapeDefinition.allowWordSplitting === false) {
                shapeDefinition.size--
                this.ctx.font = `${shapeDefinition.size}px ${shapeDefinition.font}`
              }

              if (shapeDefinition.allowWordSplitting !== false) canSplitWords = !canSplitWords
              lines.splice(0)
              current = ''
              parts = shapeDefinition.text.split(canSplitWords ? '' : ' ')
              bounds.maxX = Number.NEGATIVE_INFINITY
            } else break
          }
        }
      }
      if (loops === 1_000_000) throw new Error('Was not able to fit text.')

      bounds.maxY = lines.length * shapeDefinition.size

      shiftBounds(
        shapeDefinition.x +
          {
            left: 0,
            center: (shapeDefinition.maxWidth - bounds.maxX) / 2,
            right: shapeDefinition.maxWidth - bounds.maxX
          }[shapeDefinition.alignment],
        shapeDefinition.y +
          {
            top: 0,
            middle: (shapeDefinition.maxHeight - lines.length * shapeDefinition.size) / 2,
            bottom: shapeDefinition.maxHeight - lines.length * shapeDefinition.size
          }[shapeDefinition.baseline],
        bounds
      )

      bounds = rotateBounds(shapeDefinition.x, shapeDefinition.y, bounds, shapeDefinition.rotation)
    }

    /** @type {GlassEntryText} */
    const entry = {
      type: 'text',
      mouseMode: 'ignore',
      ...shapeDefinition,
      rotation: shapeDefinition.rotation,
      baseline: shapeDefinition.baseline,
      alignment: shapeDefinition.alignment,
      font: shapeDefinition.font,
      ...options,
      lineWidth: options.lineWidth,
      tags,
      bounds: (() => {
        if (bounds) return bounds

        let minX = shapeDefinition.x - options.lineWidth / 2
        let minY = shapeDefinition.y - options.lineWidth / 2
        const width = Math.min(
          this.ctx.measureText(shapeDefinition.text).width,
          shapeDefinition.maxWidth ?? Number.POSITIVE_INFINITY
        )
        if (shapeDefinition.baseline === 'middle') minY -= shapeDefinition.size / 2
        else if (shapeDefinition.baseline === 'bottom') minY -= shapeDefinition.size
        if (shapeDefinition.alignment === 'center') minX -= width / 2
        else if (shapeDefinition.alignment === 'right') minX -= width

        return rotateBounds(
          shapeDefinition.x,
          shapeDefinition.y,
          {
            minX,
            minY,
            maxX: minX + width + options.lineWidth / 2,
            maxY: minY + shapeDefinition.size + options.lineWidth / 2
          },
          shapeDefinition.rotation
        )
      })(),
      /**
       * @param {number} scale
       */
      scale(scale) {
        if (this.size === undefined) throw new TypeError('Missing size')
        this.x *= scale
        this.y *= scale
        this.size *= scale
        this.lineWidth *= scale
        if (this.maxWidth) this.maxWidth *= scale
        if (this.maxHeight) this.maxHeight *= scale
        scaleBounds(scale, this.bounds)
        if (options.shadowBlur) options.shadowBlur *= scale
      },
      /**
       * @param {number} x
       * @param {number} y
       */
      shift(x, y) {
        this.x += x
        this.y += y
        shiftBounds(x, y, this.bounds)
      },
      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        if (this.text === undefined) throw new TypeError('Missing text')

        if (this.rotation) {
          ctx.save()
          ctx.translate(this.x, this.y)
          ctx.rotate((this.rotation * Math.PI) / 180)
          ctx.translate(-this.x, -this.y)
        }
        const font = `${this.size}px ${this.font}`
        ctx.font = font
        ctx.textAlign = this.alignment
        ctx.textBaseline = this.baseline
        if (this.maxWidth && this.maxHeight) {
          const minX = this.x
          const minY = this.y
          const maxX = this.x + this.maxWidth
          const maxY = this.y + this.maxHeight

          let x = { left: minX, center: minX + (maxX - minX) / 2, right: maxX }[this.alignment]
          let y = {
            top: minY,
            middle: minY + (maxY - (lines.length - 1) * this.size - minY) / 2,
            bottom: maxY - (lines.length - 1) * this.size
          }[this.baseline]

          for (const line of lines) {
            ctxClose(instance, ctx, this, true)
            if (this.lineWidth) ctx.strokeText(line, x, y)
            else ctx.fillText(line, x, y)

            y += this.size
          }
        } else {
          ctxClose(instance, ctx, this, true)
          if (this.lineWidth) ctx.strokeText(this.text, this.x, this.y, this.maxWidth)
          else ctx.fillText(this.text, this.x, this.y, this.maxWidth)
        }
        if (this.rotation) ctx.restore()
      }
    }
    this._renderStack.push(entry)
    return entry
  }

  /**
   * Create a triangle at x/y, with "legs" coming from that point to form two sides, with the final side connecting both legs ends.
   * @param {object} shapeDefinition
   * @param {number} shapeDefinition.x1
   * @param {number} shapeDefinition.y1
   * @param {number} shapeDefinition.x2
   * @param {number} shapeDefinition.y2
   * @param {number} shapeDefinition.x3
   * @param {number} shapeDefinition.y3
   * @param {number} [shapeDefinition.rotation] In degrees, clockwise with `0` being up, defaults to `0`.
   * @param {GlassDrawCallOptions | GlassColor} options
   * @param {any} [tags]
   * @return {GlassEntryTriangle}
   */
  triangle(shapeDefinition, options, ...tags) {
    const instance = this
    options = asOptions(options)
    fillDefaultOptions(this, options)
    shapeDefinition.rotation = (((shapeDefinition.rotation ?? 0) % 360) + 360) % 360

    options.lineWidth = options.lineWidth ?? 0
    options.mouseMode = options.mouseMode ?? this.defaultMouseMode
    /** @type {GlassEntryTriangle} */
    const entry = {
      type: 'triangle',
      ...shapeDefinition,
      rotation: shapeDefinition.rotation,
      ...options,
      lineWidth: options.lineWidth,
      mouseMode: options.mouseMode,
      tags,
      bounds: (() => {
        let minX = Number.POSITIVE_INFINITY
        let minY = Number.POSITIVE_INFINITY
        let maxX = Number.NEGATIVE_INFINITY
        let maxY = Number.NEGATIVE_INFINITY
        const angleInRadians = (shapeDefinition.rotation * Math.PI) / 180
        const cos = Math.cos(angleInRadians)
        const sin = Math.sin(angleInRadians)
        for (const point of [
          {
            x: shapeDefinition.x1,
            y: shapeDefinition.y1
          },
          {
            x: shapeDefinition.x2,
            y: shapeDefinition.y2
          },
          {
            x: shapeDefinition.x3,
            y: shapeDefinition.y3
          }
        ].map(point => [
          cos * (point.x - shapeDefinition.x1) - sin * (point.y - shapeDefinition.y1) + shapeDefinition.x1,
          sin * (point.x - shapeDefinition.x1) + cos * (point.y - shapeDefinition.y1) + shapeDefinition.y1
        ])) {
          minX = Math.min(minX, point[0])
          minY = Math.min(minY, point[1])
          maxX = Math.max(maxX, point[0])
          maxY = Math.max(maxY, point[1])
        }
        return {
          minX: minX - options.lineWidth / 2,
          minY: minY - options.lineWidth / 2,
          maxX: maxX + options.lineWidth / 2,
          maxY: maxY + options.lineWidth / 2
        }
      })(),
      /**
       * @param {number} px
       * @param {number} py
       * @returns {boolean}
       */
      hasPoint(px, py) {
        const cos = Math.cos((this.rotation * Math.PI) / 180)
        const sin = Math.sin((this.rotation * Math.PI) / 180)

        /** @type {number[]} */
        const [x1, y1, x2, y2, x3, y3] = [
          {
            x: this.x1,
            y: this.y1
          },
          {
            x: this.x2,
            y: this.y2
          },
          {
            x: this.x3,
            y: this.y3
          }
        ].flatMap(point => [
          cos * (point.x - this.x1) - sin * (point.y - this.y1) + this.x1,
          sin * (point.x - this.x1) + cos * (point.y - this.y1) + this.y1
        ])

        const v0x = x3 - x1
        const v0y = y3 - y1
        const v1x = x2 - x1
        const v1y = y2 - y1
        const v2x = px - x1
        const v2y = py - y1

        const dot00 = v0x * v0x + v0y * v0y
        const dot01 = v0x * v1x + v0y * v1y
        const dot02 = v0x * v2x + v0y * v2y
        const dot11 = v1x * v1x + v1y * v1y
        const dot12 = v1x * v2x + v1y * v2y

        const denom = dot00 * dot11 - dot01 * dot01
        const u = (dot11 * dot02 - dot01 * dot12) / denom
        const v = (dot00 * dot12 - dot01 * dot02) / denom

        return u >= 0 && v >= 0 && u + v <= 1
      },
      /**
       * @param {number} scale
       */
      scale(scale) {
        this.x1 *= scale
        this.y1 *= scale
        this.x2 *= scale
        this.y2 *= scale
        this.x3 *= scale
        this.y3 *= scale

        this.lineWidth *= scale
        scaleBounds(scale, this.bounds)
        if (options.shadowBlur) options.shadowBlur *= scale
      },
      /**
       * @param {number} x
       * @param {number} y
       */
      shift(x, y) {
        this.x1 += x
        this.y1 += y
        this.x2 += x
        this.y2 += y
        this.x3 += x
        this.y3 += y

        shiftBounds(x, y, this.bounds)
      },
      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        ctx.beginPath()

        const angleInRadians = (this.rotation * Math.PI) / 180
        const cos = Math.cos(angleInRadians)
        const sin = Math.sin(angleInRadians)

        const points = [
          {
            x: this.x1,
            y: this.y1
          },
          {
            x: this.x2,
            y: this.y2
          },
          {
            x: this.x3,
            y: this.y3
          }
        ].map(point => ({
          x: cos * (point.x - this.x1) - sin * (point.y - this.y1) + this.x1,
          y: sin * (point.x - this.x1) + cos * (point.y - this.y1) + this.y1
        }))

        ctx.moveTo(points[0].x, points[0].y)

        for (let i = 1; i <= points.length; i++) ctx.lineTo(points[i % points.length].x, points[i % points.length].y)
        ctxClose(instance, ctx, this)
      }
    }
    this._renderStack.push(entry)
    return entry
  }

  /**
   * Just draws a basic line, a lineWidth must be passed in options.
   * @param {object} shapeDefinition
   * @param {number} shapeDefinition.x1
   * @param {number} shapeDefinition.y1
   * @param {number} shapeDefinition.x2
   * @param {number} shapeDefinition.y2
   * @param {GlassDrawCallOptions & { lineWidth: number }} options
   * @param {any} [tags]
   * @returns {GlassEntryLine}
   */
  line(shapeDefinition, options, ...tags) {
    const instance = this
    if (options.lineWidth === undefined) throw new Error('Cannot draw a line of undefined width.')
    fillDefaultOptions(this, options)
    options.mouseMode = options.mouseMode ?? this.defaultMouseMode
    /** @type {GlassEntryLine} */
    const entry = {
      type: 'line',
      ...shapeDefinition,
      ...options,
      lineWidth: options.lineWidth,
      mouseMode: options.mouseMode,
      tags,
      bounds: (() => {
        const { x1, y1, x2, y2 } = shapeDefinition
        const lineWidth = options.lineWidth

        // If the lineCap mode is 'round' then I can just merge the bounding boxes of the circles at the ends.

        if (options.lineCap === 'round') {
          const cir1Bounds = {
            minX: x1 - lineWidth / 2,
            minY: y1 - lineWidth / 2,
            maxX: x1 + lineWidth / 2,
            maxY: y1 + lineWidth / 2
          }

          const cir2Bounds = {
            minX: x2 - lineWidth / 2,
            minY: y2 - lineWidth / 2,
            maxX: x2 + lineWidth / 2,
            maxY: y2 + lineWidth / 2
          }

          return {
            minX: Math.min(cir1Bounds.minX, cir2Bounds.minX),
            minY: Math.min(cir1Bounds.minY, cir2Bounds.minY),
            maxX: Math.max(cir1Bounds.maxX, cir2Bounds.maxX),
            maxY: Math.max(cir1Bounds.maxY, cir2Bounds.maxY)
          }
        }

        // Otherwise, I have to treat the line as a rectangle, extend the ends based on the lineCap, then rotate it…

        const angle = Math.atan2(y2 - y1, x2 - x1)
        const length = Math.sqrt(Math.abs(x2 - x1) ** 2 + Math.abs(y2 - y1) ** 2)

        const lineCapSize = options.lineCap === 'butt' ? 0 : options.lineWidth / 2

        const rectCorners = {
          x1: -lineCapSize,
          y1: -options.lineWidth / 2,
          x2: length + lineCapSize,
          y2: options.lineWidth / 2
        }

        const rect = {
          x1: rectCorners.x1,
          y1: rectCorners.y1,
          x2: rectCorners.x1,
          y2: rectCorners.y2,
          x3: rectCorners.x2,
          y3: rectCorners.y2,
          x4: rectCorners.x2,
          y4: rectCorners.y1
        }

        const rotatedRect = {
          x1: Math.cos(angle) * rect.x1 - Math.sin(angle) * rect.y1,
          y1: Math.sin(angle) * rect.x1 + Math.cos(angle) * rect.y1,
          x2: Math.cos(angle) * rect.x2 - Math.sin(angle) * rect.y2,
          y2: Math.sin(angle) * rect.x2 + Math.cos(angle) * rect.y2,
          x3: Math.cos(angle) * rect.x3 - Math.sin(angle) * rect.y3,
          y3: Math.sin(angle) * rect.x3 + Math.cos(angle) * rect.y3,
          x4: Math.cos(angle) * rect.x4 - Math.sin(angle) * rect.y4,
          y4: Math.sin(angle) * rect.x4 + Math.cos(angle) * rect.y4
        }

        const shiftedRect = {
          x1: rotatedRect.x1 + x1,
          y1: rotatedRect.y1 + y1,
          x2: rotatedRect.x2 + x1,
          y2: rotatedRect.y2 + y1,
          x3: rotatedRect.x3 + x1,
          y3: rotatedRect.y3 + y1,
          x4: rotatedRect.x4 + x1,
          y4: rotatedRect.y4 + y1
        }

        return {
          minX: Math.min(shiftedRect.x1, shiftedRect.x2, shiftedRect.x3, shiftedRect.x4),
          minY: Math.min(shiftedRect.y1, shiftedRect.y2, shiftedRect.y3, shiftedRect.y4),
          maxX: Math.max(shiftedRect.x1, shiftedRect.x2, shiftedRect.x3, shiftedRect.x4),
          maxY: Math.max(shiftedRect.y1, shiftedRect.y2, shiftedRect.y3, shiftedRect.y4)
        }
      })(),
      /**
       * @param {number} px
       * @param {number} py
       * @returns {boolean}
       */
      hasPoint(px, py) {
        if (this.lineCap === 'round')
          return distanceToLine(px, py, this.x1, this.y1, this.x2, this.y2) <= this.lineWidth / 2
        const cx = (this.x1 + this.x2) / 2
        const cy = (this.y1 + this.y2) / 2
        const width =
          distanceBetweenPoints(this.x1, this.y1, cx, cy) * 2 + (this.lineCap === 'square' ? this.lineWidth : 0)
        const angle = Math.atan2(this.y1 - this.y2, this.x1 - this.x2)
        return isPointInRect(px, py, cx, cy, width, this.lineWidth, angle, 'center')
      },
      /**
       * @param {number} scale
       */
      scale(scale) {
        this.x1 *= scale
        this.y1 *= scale
        this.x2 *= scale
        this.y2 *= scale

        this.lineWidth *= scale
        scaleBounds(scale, this.bounds)
        if (options.shadowBlur) options.shadowBlur *= scale
      },
      /**
       * @param {number} x
       * @param {number} y
       */
      shift(x, y) {
        this.x1 += x
        this.y1 += y
        this.x2 += x
        this.y2 += y

        shiftBounds(x, y, this.bounds)
      },
      /** @param {CanvasRenderingContext2D} ctx */
      render(ctx) {
        ctx.beginPath()

        ctx.moveTo(this.x1, this.y1)
        ctx.lineTo(this.x2, this.y2)

        ctxClose(instance, ctx, this)
      }
    }
    this._renderStack.push(entry)
    return entry
  }
}
