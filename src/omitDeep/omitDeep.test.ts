import { expect, it } from 'vitest';

import { omitDeep } from '../index';

it('omitDeep', () => {
  const object = {
    a: 'remove',
    b: 'keep',
    nested: { a: 1, b: 2 },
    items: [{ a: 3, b: 4 }, 'keep', null, [{ a: 5, b: 6 }]]
  };

  expect(omitDeep(object, 'a')).toStrictEqual({
    b: 'keep',
    nested: { b: 2 },
    items: [{ b: 4 }, 'keep', null, [{ b: 6 }]]
  });
  expect(omitDeep(null, 'a')).toBeNull();
});
