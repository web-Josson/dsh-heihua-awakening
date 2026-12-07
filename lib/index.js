/**
 * dsh-heihua-awakening — 宿主（Node）半
 *
 * 设计约束（对应「不影响其它插件和依赖」）：
 *   1. 不 provide 任何服务，不占用任何命名空间，不注册任何 Remote / 路由；
 *   2. 不修改任何既有 entry、配置树或 node_modules；
 *   3. 全部视觉逻辑都在 client 半，本文件只是让包能被 Loader 正常导入。
 */

export const name = 'dsh-heihua-awakening'

/** Loader 用它在启动日志里标识这个 entry；不参与任何其它插件的解析。 */
export function apply(ctx) {
  // 刻意留空：本插件没有宿主侧副作用。
  // ctx.effect(...) 在这里注册也只会增加启动/卸载开销，收益为零。
  void ctx
}

export function inject() {
  return []
}
