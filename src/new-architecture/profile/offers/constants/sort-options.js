/* eslint-disable no-unsafe-optional-chaining */
// TODO: implement sort by prices

export const sortOptions = [
  {
    id: 1,
    title: 'По умолчанию',
    cb: (a, b) => b.id - a.id,
  },
  {
    id: 2,
    title: 'Последовательно',
    cb: (a, b) => a.id - b.id,
  },
  {
    id: 3,
    title: 'По группам ( А - Z )',
    cb: (a, b) => a.sectionGroupId - b.sectionGroupId,
  },
  {
    id: 4,
    title: 'По цене',
    cb: (a, b) =>
      Math?.min?.apply?.(
        null,
        a?.priceGroup?.rates
          ?.map(item => ({
            cost: item.cost,
            isCaught: item.isCaught,
            caughtValue: item.caughtValue,
            isHelp: item.isHelp,
            helpValue: item.helpValue,
            isWithNorm: item.isWithNorm,
            withNormValue: item.withNormValue,
            isWithoutNorm: item.isWithoutNorm,
            withoutNormValue: item.withoutNormValue,
          }))
          ?.map(
            ({
              cost,
              isCaught,
              caughtValue,
              isHelp,
              helpValue,
              isWithNorm,
              withNormValue,
              isWithoutNorm,
              withoutNormValue,
            }) =>
              Math.min(
                ...[
                  Number(cost),
                  Number(isCaught && caughtValue),
                  Number(isHelp && helpValue),
                  Number(isWithNorm && withNormValue),
                  Number(isWithoutNorm && withoutNormValue),
                ].filter(item => item !== 0),
              ),
          ),
      ) -
      Math?.min?.apply?.(
        null,
        b?.priceGroup?.rates
          ?.map(item => ({
            cost: item.cost,
            isCaught: item.isCaught,
            caughtValue: item.caughtValue,
            isHelp: item.isHelp,
            helpValue: item.helpValue,
            isWithNorm: item.isWithNorm,
            withNormValue: item.withNormValue,
            isWithoutNorm: item.isWithoutNorm,
            withoutNormValue: item.withoutNormValue,
          }))
          ?.map(
            ({
              cost,
              isCaught,
              caughtValue,
              isHelp,
              helpValue,
              isWithNorm,
              withNormValue,
              isWithoutNorm,
              withoutNormValue,
            }) =>
              Math.min(
                ...[
                  Number(cost),
                  Number(isCaught && caughtValue),
                  Number(isHelp && helpValue),
                  Number(isWithNorm && withNormValue),
                  Number(isWithoutNorm && withoutNormValue),
                ]?.filter(item => item !== 0),
              ),
          ),
      ),
  },
  {
    id: 5,
    title: 'Сначала Скидки',
    cb: (a, b) =>
      Math?.min?.apply?.(
        null,
        a?.promotionGroup?.rates
          ?.map(item => ({
            cost: item.cost,
            isCaught: item.isCaught,
            caughtValue: item.caughtValue,
            isHelp: item.isHelp,
            helpValue: item.helpValue,
            isWithNorm: item.isWithNorm,
            withNormValue: item.withNormValue,
            isWithoutNorm: item.isWithoutNorm,
            withoutNormValue: item.withoutNormValue,
          }))
          ?.map(
            ({
              cost,
              isCaught,
              caughtValue,
              isHelp,
              helpValue,
              isWithNorm,
              withNormValue,
              isWithoutNorm,
              withoutNormValue,
            }) =>
              Number(
                Boolean(
                  (cost && cost !== '0 %') ||
                    (isCaught && caughtValue && caughtValue !== '0 %') ||
                    (isHelp && helpValue && helpValue !== '0 %') ||
                    (isWithNorm && withNormValue && withNormValue !== '0 %') ||
                    (isWithoutNorm && withoutNormValue && withoutNormValue !== '0 %'),
                ),
              ),
          ),
      ) -
      Math?.min?.apply?.(
        null,
        b?.promotionGroup?.rates
          ?.map(item => ({
            cost: item.cost,
            isCaught: item.isCaught,
            caughtValue: item.caughtValue,
            isHelp: item.isHelp,
            helpValue: item.helpValue,
            isWithNorm: item.isWithNorm,
            withNormValue: item.withNormValue,
            isWithoutNorm: item.isWithoutNorm,
            withoutNormValue: item.withoutNormValue,
          }))
          ?.map(
            ({
              cost,
              isCaught,
              caughtValue,
              isHelp,
              helpValue,
              isWithNorm,
              withNormValue,
              isWithoutNorm,
              withoutNormValue,
            }) =>
              Number(
                Boolean(
                  (cost && cost !== '0 %') ||
                    (isCaught && caughtValue && caughtValue !== '0 %') ||
                    (isHelp && helpValue && helpValue !== '0 %') ||
                    (isWithNorm && withNormValue && withNormValue !== '0 %') ||
                    (isWithoutNorm && withoutNormValue && withoutNormValue !== '0 %'),
                ),
              ),
          ),
      ),
  },
  {
    id: 6,
    title: 'Сначала Акции',
    value: 'blocked',
    cb: (a, b) =>
      Math?.min?.apply?.(
        null,
        a?.discountGroup?.rates
          ?.map(item => ({
            cost: item.cost,
            isCaught: item.isCaught,
            caughtValue: item.caughtValue,
            isHelp: item.isHelp,
            helpValue: item.helpValue,
            isWithNorm: item.isWithNorm,
            withNormValue: item.withNormValue,
            isWithoutNorm: item.isWithoutNorm,
            withoutNormValue: item.withoutNormValue,
          }))
          ?.map(
            ({
              cost,
              isCaught,
              caughtValue,
              isHelp,
              helpValue,
              isWithNorm,
              withNormValue,
              isWithoutNorm,
              withoutNormValue,
            }) =>
              Number(
                Boolean(
                  (cost && cost !== '0 %') ||
                    (isCaught && caughtValue && caughtValue !== '0 %') ||
                    (isHelp && helpValue && helpValue !== '0 %') ||
                    (isWithNorm && withNormValue && withNormValue !== '0 %') ||
                    (isWithoutNorm && withoutNormValue && withoutNormValue !== '0 %'),
                ),
              ),
          ),
      ) -
      Math?.min?.apply?.(
        null,
        b?.discountGroup?.rates
          ?.map(item => ({
            cost: item.cost,
            isCaught: item.isCaught,
            caughtValue: item.caughtValue,
            isHelp: item.isHelp,
            helpValue: item.helpValue,
            isWithNorm: item.isWithNorm,
            withNormValue: item.withNormValue,
            isWithoutNorm: item.isWithoutNorm,
            withoutNormValue: item.withoutNormValue,
          }))
          ?.map(
            ({
              cost,
              isCaught,
              caughtValue,
              isHelp,
              helpValue,
              isWithNorm,
              withNormValue,
              isWithoutNorm,
              withoutNormValue,
            }) =>
              Number(
                Boolean(
                  (cost && cost !== '0 %') ||
                    (isCaught && caughtValue && caughtValue !== '0 %') ||
                    (isHelp && helpValue && helpValue !== '0 %') ||
                    (isWithNorm && withNormValue && withNormValue !== '0 %') ||
                    (isWithoutNorm && withoutNormValue && withoutNormValue !== '0 %'),
                ),
              ),
          ),
      ),
  },
];
