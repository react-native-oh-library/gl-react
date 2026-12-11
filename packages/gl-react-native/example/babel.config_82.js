module.exports = {
  presets: ['module:@react-native/babel-preset'],
  overrides: [
    {
      // 仓库根 src/*.tsx 的 `declare` 类字段会被 preset 里的
      // flow-strip-types（allowDeclareFields 默认关闭）拦下报错。
      // 对 TS 文件先跑一个开启 allowDeclareFields 的实例
      // （config 内插件先于 preset 插件执行），把 declare 字段删掉，
      // 与 TS 插件自身的处理一致；preset 里那个实例之后无 declare 可见。
      test: /\.tsx?$/,
      plugins: [
        ['@babel/plugin-transform-flow-strip-types', {allowDeclareFields: true}],
      ],
    },
  ],
};
