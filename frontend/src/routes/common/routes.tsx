import WorkspaceDashboard from '@/page/workspace/Dashboard';
import Members from '@/page/workspace/Members';
import ProjectDetails from '@/page/workspace/ProjectDetails';
import Settings from '@/page/workspace/Settings';
import Tasks from '@/page/workspace/Tasks';
import { BASE_ROUTE, PROTECTED_ROUTES } from './routePaths';
import InviteUser from '@/page/invite/InviteUser';
import RedirectToWorkspace from '@/components/redirect-to-workspace';

export const authenticationRoutePaths = [];

export const protectedRoutePaths = [
  { path: PROTECTED_ROUTES.WORKSPACE, element: <WorkspaceDashboard /> },
  { path: PROTECTED_ROUTES.TASKS, element: <Tasks /> },
  { path: PROTECTED_ROUTES.MEMBERS, element: <Members /> },
  { path: PROTECTED_ROUTES.SETTINGS, element: <Settings /> },
  { path: PROTECTED_ROUTES.PROJECT_DETAILS, element: <ProjectDetails /> },
];

export const baseRoutePaths = [
  { path: BASE_ROUTE.INVITE_URL, element: <InviteUser /> },
  { path: '/', element: <RedirectToWorkspace /> }
];

