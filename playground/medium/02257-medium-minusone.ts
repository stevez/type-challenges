/*
  2257 - MinusOne
  -------
  by Mustafo Faiz (@fayzzzm) #medium #math

  ### Question

  Given a number (always positive) as a type. Your type should return the number decreased by one.

  For example:

  ```ts
  type Zero = MinusOne<1> // 0
  type FiftyFour = MinusOne<55> // 54
  ```

  > View on GitHub: https://tsch.js.org/2257
*/

/* _____________ Your Code Here _____________ */
// Split into "everything except last" and "last digit"
type SplitLast<S extends string, Acc extends string = ''> = 
  S extends `${infer First}${infer Rest}`
    ? Rest extends ''
      ? [Acc, First]  // First is the last char
      : SplitLast<Rest, `${Acc}${First}`>
    : [Acc, S]

type MinusOneDigit = {
  '0': '9', '1': '0', '2': '1', '3': '2', '4': '3',
  '5': '4', '6': '5', '7': '6', '8': '7', '9': '8'
}

// Strip leading zeros: '09' -> '9', '009' -> '9', '0' -> '0'
type StripLeadingZeros<S extends string> = S extends '0'
  ? S
  : S extends `0${infer Rest}`
    ? StripLeadingZeros<Rest>
    : S

type MyToNumber<S extends string> = S extends `${infer N extends number}` ? N : never

type MinusOneStr<T extends string> = SplitLast<T> extends [infer Prefix extends string, infer Last extends keyof MinusOneDigit]
                          ? Last extends '0'
                           ? Prefix extends ''
                             ? never
                             : `${MinusOneStr<Prefix>}9`
                           : `${Prefix}${MinusOneDigit[Last]}`
                          : never

type MinusOne<T extends number> = MyToNumber<StripLeadingZeros<MinusOneStr<`${T}`>>>

type test = MinusOne<10>
type test1 = MyToNumber<'09'>
type test2 = MinusOneStr<'10'>
/* _____________ Test Cases _____________ */
import type { Equal, Expect } from '@type-challenges/utils'

type cases = [
  Expect<Equal<MinusOne<1>, 0>>,
  Expect<Equal<MinusOne<55>, 54>>,
  Expect<Equal<MinusOne<3>, 2>>,
  Expect<Equal<MinusOne<10>, 9>>,
  Expect<Equal<MinusOne<100>, 99>>,
  Expect<Equal<MinusOne<1101>, 1100>>,
  Expect<Equal<MinusOne<9_007_199_254_740_992>, 9_007_199_254_740_991>>,
]

/* _____________ Further Steps _____________ */
/*
  > Share your solutions: https://tsch.js.org/2257/answer
  > View solutions: https://tsch.js.org/2257/solutions
  > More Challenges: https://tsch.js.org
*/
