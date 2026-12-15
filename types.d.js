/** @import { Glass } from './Glass.js' */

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
 * @typedef {object} GlassEntryPaneProps
 * @property {'pane'} type
 * @property {number} x
 * @property {number} y
 * @property {number} width
 * @property {number} height
 * @property {GlassEntry[]} entries
 * @property {GlassEntryPane[]} panes
 * @property {Bounds} bounds
 * @property {Glass['createPane']} createPane
 *
 * @typedef {GlassEntryPaneProps & { [key in keyof SpriteAbleFuncNames]: SpriteAbleFuncMap[key] }} GlassEntryPane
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
