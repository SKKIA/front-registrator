import { describe, it, expect } from 'vitest';
import {getApiQueueMap} from "@/api";

describe('getApiQueueMap', () => {
    it('Если дать `undefined`, то пустая строчка', () => {
        const result = getApiQueueMap(undefined);
        expect(result).toBe("");
    });

    it('Если дать пустой Map, то пуста строчка', () => {
        const result = getApiQueueMap(new Map());
        expect(result).toBe("");
    });

    it('Если в Map 1 поле, то оно запишется так: key=value', () => {
        const queue = new Map([['page', '1']]);
        const result = getApiQueueMap(queue);
        expect(result).toBe('page=1');
    });

    it('Если в Map много полей, то они запишутся так: key1=value1&key2=value2&...', () => {
        const queue = new Map([
            ['page', '1'],
            ['limit', '10'],
            ['sort', 'name']
        ]);
        const result = getApiQueueMap(queue);
        expect(result).toBe('page=1&limit=10&sort=name');
    });

    it('Если дать спецсимаолы, должны правельно закодироваться 1', () => {
        const queue = new Map([
            ['query', 'test&value'],
            ['category', 'books&movies'],
        ]);
        const result = getApiQueueMap(queue);
        expect(result).toBe('query=test%26value&category=books%26movies');
    });

    it('Если дать спецсимаолы, должны правельно закодироваться 2', () => {
        const queue = new Map([
            ['name', 'John Doe'],
            ['email', 'john@example.com']
        ]);
        const result = getApiQueueMap(queue);
        expect(result).toBe('name=John%20Doe&email=john%40example.com');
    });

    it('Если дать пыстые значения, то они запушуться правельно', () => {
        const queue = new Map([
            ['empty', ''],
            ['null', null],
            ['undefined', undefined]
        ]);
        const result = getApiQueueMap(queue);
        expect(result).toBe('empty=&null=null&undefined=undefined');
    });
});