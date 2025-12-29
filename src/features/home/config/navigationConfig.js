import { Home, Calendar, User, CheckSquare, Receipt } from 'lucide-react';

export const bottomNavItems = [
    {
        icon: Home,
        label: 'Home',
        path: '/landing',
        id: 'home'
    },
    {
        icon: CheckSquare,
        label: 'Tasks',
        path: '/tasks',
        id: 'tasks'
    },
    {
        icon: Receipt,
        label: 'Expenses',
        path: '/expenses',
        id: 'expenses'
    },
    {
        icon: Calendar,
        label: 'Leaves',
        path: '/leaves',
        id: 'leaves'
    },
    {
        icon: User,
        label: 'Profile',
        path: '/profile',
        id: 'profile'
    }
];
