import {describe, expect, it} from 'vitest';
import {getApiQueue} from "@/api";

describe('getApiQueue', () => {
    it('Если дать `undefined`, то пустая строчка', () => {
        const result = getApiQueue(undefined);
        expect(result).toBe('');
    });

    it('Если дать пустой объект, то пуста строчка', () => {
        const result = getApiQueue({});
        expect(result).toBe('');
    });

    it('Если в обекте 1 поле, то оно запишется так: key=value', () => {
        const queue = {page: 1};
        const result = getApiQueue(queue);
        expect(result).toBe('page=1');
    });

    it('Если в обекте много полей, то они запишутся так: key1=value1&key2=value2&...', () => {
        const queue = {page: 1, limit: 10, sort: 'name'};
        const result = getApiQueue(queue);
        expect(result).toBe('page=1&limit=10&sort=name');
    });

    it('Если в обекте значения строчи, то они должны записаться', () => {
        const queue = {name: 'John', city: 'New York'};
        const result = getApiQueue(queue);
        expect(result).toBe('name=John&city=New York');
    });

    it('Если в обекте значения числа, то они должны записаться', () => {
        const queue = {id: 123, count: 456};
        const result = getApiQueue(queue);
        expect(result).toBe('id=123&count=456');
    });

    it('Если в обекте значения boolean, то они должны записаться', () => {
        const queue = {active: true, verified: false};
        const result = getApiQueue(queue);
        expect(result).toBe('active=true&verified=false');
    });

    it('Если в обекте значения null, то они должны записаться', () => {
        const queue = {value: null};
        const result = getApiQueue(queue);
        expect(result).toBe('value=null');
    });
});