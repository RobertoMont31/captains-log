import type { Meta, StoryObj } from '@storybook/react-native';

import { Page } from './Page';

const meta = {
  component: Page,
  title: 'Example/Page',
} satisfies Meta<typeof Page>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
