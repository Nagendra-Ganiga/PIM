import React from 'react';
import { View, Text } from 'react-native';

import SectionHeader, {
  type SectionHeaderProps,
} from '../../UI/Card/CardHeader/CardHeader';
import Button, { type ButtonProps } from '../../UI/Button/Button';
import Card from '../../UI/Card/Card';

export type ScheduleScopeItem = {
  id: number;
  label: string;
  value: string;
};

export type ScheduleScopeProps = {
  sectionHeader?: SectionHeaderProps;
  buttonProps?: ButtonProps;
  scheduleScopeData: ScheduleScopeItem[];
  footerTitle?: string;
};

export default function ScheduleScope({
  sectionHeader,
  buttonProps,
  scheduleScopeData,
}: ScheduleScopeProps) {
  return (
    <Card>
      {/* Header */}
      {sectionHeader && <SectionHeader {...sectionHeader} />}

      {/* Device Details */}
      <View className={ScheduleScopeStyles.list}>
        {scheduleScopeData.map(item => (
          <View key={item.id} className={ScheduleScopeStyles.row}>
            <Text className={ScheduleScopeStyles.label}>{item.label}</Text>

            <Text className={ScheduleScopeStyles.value}>{item.value}</Text>
          </View>
        ))}
      </View>

      {/* Footer Action */}

      {buttonProps && (
        <View className={ScheduleScopeStyles.footer}>
          <Button {...buttonProps} />
        </View>
      )}
    </Card>
  );
}

export const ScheduleScopeStyles = {
  list: 'flex-col',
  row: 'flex-row items-center justify-between px-[20px] py-[20px] border-b border-gray',
  label: 'text12RMediumGray',
  value: 'text12BDarkNavyBlue',
  footer: 'flex-row items-center justify-center gap-[5px] py-[20px]',
  footerText: 'text14BBrandBlue',
};
