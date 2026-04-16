import type { Meta, StoryObj } from '@storybook/react-vite';

import { List } from './List';

const meta = {
    title: 'Example/List',
    component: List,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs']
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
    args: {
        line: [],
    },
};

export const Default: Story = {
    args: {
        line: ['Default line'],
    },
};

export const CoupleLines: Story = {
    args: {
        line: ['1', '2'],
    },
};

export const MoreLines: Story = {
    args: {
        line: ['1', '2', '3', '4', '5'],
    },
};