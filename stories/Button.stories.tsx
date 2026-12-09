import { View } from 'react-native';
import { fn } from 'storybook/test';

import preview from '../.storybook/preview';
import { Button } from './Button';

const meta = preview.meta({
  // Use `fn` to spy on the onPress arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#story-args
  args: { onPress: fn() },
  component: Button,
  decorators: [
    (Story) => (
      <View style={{ alignItems: 'flex-start', flex: 1 }}>
        <Story />
      </View>
    ),
  ],
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  title: 'Example/Button',
});

export const Primary = meta.story({
  args: {
    label: 'Button',
    primary: true,
  },
});

export const Secondary = meta.story({
  args: {
    label: 'Button',
  },
});

export const Large = meta.story({
  args: {
    label: 'Button',
    size: 'large',
  },
});

export const Small = meta.story({
  args: {
    label: 'Button',
    size: 'small',
  },
});
