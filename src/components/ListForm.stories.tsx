import type { Meta, StoryObj } from '@storybook/react-vite';

import { ListForm } from './ListForm';
import { fn } from 'storybook/test';

const meta = {
    title: 'Example/ListForm',
    component: ListForm,
    args: {
        onChanges: fn(),
        onLogin: fn(),
    },
} satisfies Meta<typeof ListForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
    args: {
        user: '',
        line: '',
        errorMsg: '',
    },
};

export const HalfWay: Story = {
    args: {
        user: 'john_doe',
        line: '',
        errorMsg: '',
    },
};

export const Wrong: Story = {
    args: {
        user: '',
        line: '',
        errorMsg: 'User and line cannot be empty',
    },
};