// 活动详情页在两套上下文里都会被挂载，滚动规则必须都成立：
//   1) 农场 `/activity`：外层 `.farm-page-content.is-activity-detail` 是 overflow:hidden，
//      页面根元素是它的直接子元素，高度确定 → 页面自己滚。
//   2) 牧场 `/ranch/activity`：页面挂在 `Ranch.vue` 的 `.ranch-page` 里，
//      而 `.ranch-page` 自身高度是 auto（外层内容区没被切成 flex 列）→ 高度不定。
//
// 关键约束：flex-basis 不能是 0。basis 0 在「高度确定」的父级里没问题，
// 但在「高度 auto」的父级里会把内容区压成 0 高，表现就是「从牧场侧边栏进去无法下滑」。
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

const here = path.dirname(fileURLToPath(import.meta.url))
const webRoot = path.resolve(here, '..')
const read = rel => fs.readFileSync(path.join(webRoot, rel), 'utf8').replace(/\r\n/g, '\n')

function ruleBody(css, selector) {
  const start = css.indexOf(`${selector} {`)
  assert.ok(start >= 0, `缺少样式规则：${selector}`)
  const end = css.indexOf('}', start)
  assert.ok(end > start, `样式规则未闭合：${selector}`)
  return css.slice(start + selector.length, end)
}

test('牧场活动容器是高度 auto 的 flex 列（页面不能依赖 basis 0 撑高）', () => {
  const css = read('src/views/Ranch.vue')
  const body = ruleBody(css, '.ranch-page')
  assert.match(body, /flex-direction:\s*column/, '牧场页是纵向 flex 容器')
  // 去掉 min-height 再判：这里要确认的是「没有确定的 height」，min-height:0 不算。
  const withoutMinHeight = body.replace(/min-height/g, '')
  assert.doesNotMatch(withoutMinHeight, /height:\s*(100%|\d)/, '这里没有确定高度，子项不能靠 flex-basis 0 得到高度')
})

test('牧歌初启页面在两种上下文里都能滚动', () => {
  const css = read('src/views/activity-center/MugePage.vue')
  const root = ruleBody(css, '.muge')
  assert.match(root, /flex:\s*1 1 auto/, '.muge 要长满父级，但 basis 必须留 auto')
  assert.match(root, /min-height:\s*0/, '.muge 必须允许收缩，否则内容溢出到被裁剪的外层')

  const content = ruleBody(css, '.muge-content')
  assert.match(content, /overflow-y:\s*auto/, '内容区自己滚')
  assert.match(content, /flex:\s*1 1 auto/, 'flex-basis 必须是 auto：basis 0 在牧场里会被压成 0 高')
  assert.match(content, /min-height:\s*0/, '允许收缩到可用高度，才滚得出来')

  // 标题行 / 页签固定高度，纵向压缩只允许发生在内容区。
  assert.match(ruleBody(css, '.muge-head'), /flex:\s*none/, '标题行不参与压缩')
  assert.match(ruleBody(css, '.muge-tabs'), /flex:\s*none/, '页签不参与压缩')
})

test('以薯换福页面同样不依赖 basis 0', () => {
  const css = read('src/views/activity-center/YishuHuanfuActivityPage.vue')
  const body = ruleBody(css, '.yshf-view')
  assert.match(body, /flex:\s*1 1 auto/, '.yshf-view 的 basis 必须留 auto')
  assert.match(body, /overflow-y:\s*auto/, '.yshf-view 自己滚')
})
