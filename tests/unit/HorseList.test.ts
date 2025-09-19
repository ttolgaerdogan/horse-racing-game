import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import HorseList from '../../src/components/HorseList.vue';
import store from '../../src/store';

describe('HorseList', () => {
  let wrapper: any;

  beforeEach(() => {
    wrapper = mount(HorseList, {
      global: {
        plugins: [store],
      },
    });
  });

  it('renders horse list header', () => {
    expect(wrapper.find('.header').text()).toBe('Horse List (1 - 20)');
  });

  it('renders table headers', () => {
    expect(wrapper.find('.table-header').exists()).toBe(true);
    expect(wrapper.find('.table-header .cell.name').text()).toBe('Name');
    expect(wrapper.find('.table-header .cell.cond').text()).toBe('Condition');
    expect(wrapper.find('.table-header .cell.color').text()).toBe('Color');
  });

  it('displays horses when available', async () => {
    const mockHorses = [
      { id: 1, name: 'Horse 1', color: 'Red', condition: 80 },
      { id: 2, name: 'Horse 2', color: 'Blue', condition: 60 },
    ];

    store.commit('setHorses', mockHorses);
    await wrapper.vm.$nextTick();

    const rows = wrapper.findAll('.row');
    expect(rows).toHaveLength(2);

    expect(rows[0].find('.cell.name').text()).toContain('Horse 1');
    expect(rows[0].find('.cell.cond').text()).toBe('80');
    expect(rows[0].find('.cell.color').text()).toBe('Red');
  });

  it('displays color dots with correct colors', async () => {
    const mockHorses = [
      { id: 1, name: 'Horse 1', color: 'Red', condition: 80 },
    ];

    store.commit('setHorses', mockHorses);
    await wrapper.vm.$nextTick();

    const dot = wrapper.find('.dot');
    expect(dot.attributes('style')).toContain('background: rgb(255, 0, 0)');
  });

  it('shows empty state when no horses', async () => {
    store.commit('setHorses', []);
    await wrapper.vm.$nextTick();

    const rows = wrapper.findAll('.row');
    expect(rows).toHaveLength(0);
  });
});
