import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Claude 经典配色:白天是暖象牙色纸面,夜里是暖炭灰,强调色统一为陶土橙(Crail / Book Cloth)。
const { theme, problems } = makeColors({
  label: 'Claude Classic',
  roles: {
    accent: '#d97757', // 陶土橙
    danger: '#bf4d43',
    success: '#5a8a5a',
    warning: '#c98a2b',
    pro: '#8a6fb0',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f0eee6', // Pampas 象牙底
        'surface-1': '#f5f4ee',
        'surface-2': '#faf9f5', // 纸白
        'surface-3': '#faf9f5',
        'text-primary': '#141413', // 墨黑
        'text-secondary': '#3d3d3a',
        'text-muted': '#5e5d59',
      },
    },
    git: { added: '#4f7f4f', removed: '#b8453c', modified: '#b5651d' },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1f1e1d', // 暖炭灰
        'surface-1': '#262624',
        'surface-2': '#2b2a27',
        'surface-3': '#30302e',
        'text-primary': '#faf9f5',
        'text-secondary': '#c2c0b6',
        'text-muted': '#a3a199',
      },
    },
    git: { added: '#7fb07f', removed: '#e07a6f', modified: '#e0965f' },
  },
})

// 用户气泡:白天浅一档的象牙,夜里深炭色,和 Claude 应用里的样子一致。
const { light, dark } = theme.inputs

if (light && dark) {
  light['bg-user-message'] = '#e8e5d8'
  light['text-user-message'] = '#141413'
  dark['bg-user-message'] = '#141413'
  dark['text-user-message'] = '#faf9f5'

  // 用量条等实心填充沿用 App 原版:平时蓝色、快到上限时红色。
  // 删掉这几档,App 就用它自己的颜色;链接和强调文字仍是陶土橙。
  for (const mode of [light, dark]) {
    delete mode['role-accent-fill']
    delete mode['role-accent-fill-hover']
    delete mode['role-accent-on']
  }
}

const LOOK: ThemeSetArgs = { colors: theme }


export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
