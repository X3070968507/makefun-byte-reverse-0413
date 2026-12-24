# Byte Reverse

[![make.fun · u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/X3070968507/makefun-byte-reverse-0413/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/X3070968507/makefun-byte-reverse-0413/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)

A byte-golfed Node 22 program that reads all of stdin as UTF-8 and writes
each line with its code points reversed, keeping the line order and the
`\n` separators exactly as read.

## Run

```sh
printf 'abc\nde\n' | node main.ts
# cba
# ed
```
