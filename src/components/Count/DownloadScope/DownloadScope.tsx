import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Box, ChevronRight } from 'lucide-react-native';

import SectionHeader, {
  type SectionHeaderProps,
} from '../../UI/Card/CardHeader/CardHeader';
import Card from '../../UI/Card/Card';
import Colors from '../../../styles/Colors';
import StatusBadge, { type StatusType } from '../../UI/StatusBadge/StatusBadge';

export type DownloadScopeItem = {
  id: number;
  eyebrow: string;
  title: string;
  reference: string;
  bin: string;
  status: StatusType;
  statusTitle: string;
  onPress?: () => void;
};

type ActivityCardProps = {
  sectionHeaderProps?: SectionHeaderProps;
  downloadScope: DownloadScopeItem[];
};

export default function DownloadScope({
  sectionHeaderProps,
  downloadScope,
}: ActivityCardProps) {
  return (
    <Card>
      {sectionHeaderProps && <SectionHeader {...sectionHeaderProps} />}

      <View className={DownloadScopeStyles.list}>
        {downloadScope.map(item => (
          <TouchableOpacity
            key={item.id}
            onPress={item.onPress}
            activeOpacity={0.7}
            className={DownloadScopeStyles.row}
          >
            <View className={DownloadScopeStyles.rowLeft}>
              {/* Material Icon */}
              <View className={DownloadScopeStyles.iconWrapper}>
                <Box size={20} color={Colors.darkGray} />
              </View>

              {/* Material Details */}
              <View className={DownloadScopeStyles.details}>
                <Text className={DownloadScopeStyles.eyebrow}>
                  {item.eyebrow}
                </Text>

                <Text className={DownloadScopeStyles.title}>{item.title}</Text>

                <Text className={DownloadScopeStyles.reference}>
                  {item.reference}
                </Text>
              </View>
            </View>

            {/* Bin Details */}
            <View className={DownloadScopeStyles.binContainer}>
              <Text className={DownloadScopeStyles.binLabel}>Bin</Text>
              <Text className={DownloadScopeStyles.binValue}>{item.bin}</Text>
            </View>

            {/* Status */}
            <View className={DownloadScopeStyles.statusWrapper}>
              <StatusBadge
                statusType={item.status}
                title={item.statusTitle}
                variant="badge"
              />
            </View>

            {/* Arrow */}
            <ChevronRight size={20} color={Colors.brandDarkBlue} />
          </TouchableOpacity>
        ))}
      </View>
    </Card>
  );
}

export const DownloadScopeStyles = {
  list: '',
  row: 'flex-row items-center  flex-1 gap-[30px] px-[15px] py-[15px] border-b border-lightGray',
  rowLeft: 'flex-1 flex-row items-start gap-[10px]',
  iconWrapper:
    'rounded-[10px] bg-brandSkyBlue items-center justify-center px-[10px] py-[10px]',
  details: ' gap-[5px] ',
  eyebrow: 'text10BBrandBlue',
  title: 'text12BDarkNavyBlue',
  reference: 'text10RMediumGray',
  binContainer: 'gap-[5px] item-start self-start',
  binLabel: 'text10RMediumGray',
  binValue: 'text12BBrandBlue',
  statusWrapper: 'w-[90px] shrink-0 items-center',
};
