/**
 * MIT License
 *
 * Copyright (C) 2026 Huawei Device Co., Ltd.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

const path = require('path');

module.exports = {
  testEnvironment: 'node',
  // 覆盖率用 v8 采集时 jest 只保留 rootDir 之下的文件；被测源码在 packages/gl-react/src，
  // 故 rootDir 取两个包的公共上级 packages/，再用 roots 把测试发现范围收窄回本目录。
  rootDir: path.resolve(__dirname, '../../..'),
  roots: [__dirname],
  // 被测源码（packages/gl-react/src）import 的 invariant / react / prop-types /
  // typedarray-pool / ndarray 不在 example 目录树下，按 node 规则走不到 example 的
  // node_modules，这里显式加进模块搜索路径。
  modulePaths: ['<rootDir>/gl-react-native/example/node_modules'],
  // RN 内部代码检查 __DEV__ 全局变量
  globals: {
    __DEV__: true,
  },
  setupFiles: ['<rootDir>/gl-react-native/example/jtest/jest.setup.js'],
  testMatch: ['<rootDir>/gl-react-native/example/jtest/__tests__/*-test.js'],
  transform: {
    '^.+\\.(t|j)sx?$': [
      'babel-jest',
      {
        // 隔离：不查找/不合并外部 babel 配置（仓库根的上游 babel.config.js 不参与）
        configFile: false,
        babelrc: false,
        presets: [
          ['@babel/preset-env', {targets: {node: 'current'}, modules: 'commonjs'}],
          '@babel/preset-react',
          '@babel/preset-typescript',
        ],
      },
    ],
  },
  // 允许转译 node_modules 中的 react/react-native 包（如被间接引用）
  transformIgnorePatterns: ['node_modules/(?!react-native|@react-native|react)'],
  collectCoverageFrom: [
    'gl-react/src/GLSL.ts',
    'gl-react/src/genId.ts',
    'gl-react/src/Shaders.ts',
    'gl-react/src/Uniform.ts',
    'gl-react/src/Visitor.ts',
    'gl-react/src/Visitors.ts',
    'gl-react/src/VisitorLogger.ts',
    // copyShader.ts 不列入，沿用既有统计范围（10 个文件）：它是纯 `export default <表达式>`
    // 文件，旧采集器 istanbul 对其恒报 0%；现用 v8 可统计（实测 100%），行为由 copyShader-test.js 验证。
    // 'gl-react/src/copyShader.ts',
    'gl-react/src/webgl1-constants.ts',
    'gl-react/src/WebGLRenderingContextOHOS.ts',
    'gl-react/src/helpers/invariantNoDependentsLoop.ts',
  ],
  // 覆盖率采集器用 v8：babel(istanbul) 只插桩启动目录（example）之下的文件，库源码在其外，
  // 用 istanbul 会得到空报告。
  coverageProvider: 'v8',
  // 报告仍输出到 jtest/coverage（本目录 .gitignore 已忽略）。
  coverageDirectory: '<rootDir>/gl-react-native/example/jtest/coverage',
  coverageThreshold: {
    global: {branches: 60},
  },
};
