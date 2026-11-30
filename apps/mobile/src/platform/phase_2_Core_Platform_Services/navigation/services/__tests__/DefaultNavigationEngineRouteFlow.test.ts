import type { NavigationTree } from '../../models';
import { DefaultNavigationEngine } from '../DefaultNavigationEngine';

const Home = () => null;
const Attendance = () => null;

const homeScreen = {
  type: 'screen' as const,
  name: 'Home',
  component: Home,
};
const attendanceScreen = {
  type: 'screen' as const,
  name: 'DrawerAttendance',
  component: Attendance,
};

const tree: NavigationTree = {
  root: {
    type: 'stack',
    name: 'HRMSRoot',
    children: [
      {
        type: 'navigator',
        navigator: {
          type: 'drawer',
          name: 'HRMSDrawer',
          children: [
            attendanceScreen,
            {
              type: 'navigator',
              navigator: {
                type: 'tab',
                name: 'MainTabs',
                children: [homeScreen],
              },
            },
          ],
        },
      },
    ],
  },
};

const createEngine = () => {
  const adapter = {
    getCurrentRoute: jest.fn(() => 'Welcome'),
    navigate: jest.fn(async () => undefined),
    jumpTo: jest.fn(async () => undefined),
  };
  const history = { push: jest.fn() };
  const engine = new DefaultNavigationEngine(
    { get: (name: string) => [homeScreen, attendanceScreen].find(s => s.name === name) } as any,
    { get: jest.fn() } as any,
    adapter as any,
    history as any,
    { getAllTrees: () => [tree] } as any,
    {} as any,
    {} as any,
    {} as any,
    {} as any,
  );

  const policy = jest.spyOn(engine as any, 'evaluatePolicy')
    .mockResolvedValue({ allowed: true });
  const guards = jest.spyOn(engine as any, 'executeGuards')
    .mockResolvedValue(true);
  jest.spyOn(engine as any, 'executeTransition')
    .mockImplementation(async (...args: any[]) => args[1]());

  return { engine, adapter, history, policy, guards };
};

describe('DefaultNavigationEngine route flow', () => {
  it('sends tab navigation through policy, guards, transitions, and the nested adapter target', async () => {
    const { engine, adapter, history, policy, guards } = createEngine();

    const result = await engine.navigate('Home', { day: 'today' });

    expect(result).toMatchObject({ success: true, routeName: 'Home', action: 'navigate' });
    expect(policy).toHaveBeenCalledWith('Home', { day: 'today' }, homeScreen);
    expect(guards).toHaveBeenCalledWith('Home', { day: 'today' }, undefined);
    expect(adapter.navigate).toHaveBeenCalledWith('Home', { day: 'today' }, {
      routeNames: ['HRMSDrawer', 'MainTabs', 'Home'],
      routeKind: 'screen',
      navigatorName: 'MainTabs',
      navigatorType: 'tab',
    });
    expect(history.push).toHaveBeenCalledWith(expect.objectContaining({ routeName: 'Home' }));
  });

  it('sends drawer selection through the same policy and guard pipeline as jumpTo', async () => {
    const { engine, adapter, policy, guards } = createEngine();

    const result = await engine.jumpTo('DrawerAttendance');

    expect(result).toMatchObject({ success: true, routeName: 'DrawerAttendance', action: 'jumpTo' });
    expect(policy).toHaveBeenCalledWith('DrawerAttendance', undefined, attendanceScreen);
    expect(guards).toHaveBeenCalledWith('DrawerAttendance', undefined, undefined);
    expect(adapter.jumpTo).toHaveBeenCalledWith('DrawerAttendance', undefined, {
      routeNames: ['HRMSDrawer', 'DrawerAttendance'],
      routeKind: 'screen',
      navigatorName: 'HRMSDrawer',
      navigatorType: 'drawer',
    });
  });
});
