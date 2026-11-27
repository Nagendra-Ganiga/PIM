import { View, Text, ScrollView } from 'react-native';
import React from 'react';
import Layout from '../../../components/Layout/Layout';
import { PageHeaderStyle } from '../../../styles/GlobalStyles';
import Colors from '../../../styles/Colors';
import Header from '../../../components/Layout/Header';
import { Cloud, ScanLine, Search, ChevronDown } from 'lucide-react-native';
import StatusBadge from '../../../components/UI/StatusBadge/StatusBadge';
import Card from '../../../components/UI/Card/Card';
import InputText from '../../../components/UI/InputText/InputText';
import Button from '../../../components/UI/Button/Button';
import DownloadScope, {
  type DownloadScopeItem,
} from '../../../components/Count/DownloadScope/DownloadScope';
import ScheduleScope, {
  type ScheduleScopeItem,
} from '../../../components/Count/ScheduleScope/ScheduleScope';

const downloadScope: DownloadScopeItem[] = [
  {
    id: 1,
    eyebrow: 'MAT-40218',
    title: 'Industrial sealing ring - 42 mm',
    reference: 'T-1009-07-004821 · 480 EA',
    bin: 'A-03-14',
    status: 'warning',
    statusTitle: 'Pending',
  },
  {
    id: 2,
    eyebrow: 'MAT-88241',
    title: 'Hydraulic coupling assembly',
    reference: 'T-1009-07-004820 · 108 EA',
    bin: 'A-03-16',
    status: 'info',
    statusTitle: 'Counted',
  },
];

const scheduleScopeData: ScheduleScopeItem[] = [
  {
    id: 1,
    label: 'Downloaded materials',
    value: '1,184',
  },
  {
    id: 2,
    label: 'Pending',
    value: '320',
  },
  {
    id: 3,
    label: 'Batch managed',
    value: '726',
  },
  {
    id: 4,
    label: 'Storage location',
    value: 'RM01',
  },
];
export default function CountScreen() {
  return (
    <Layout
      header={
        <Header
          title="Find material"
          subtitle="PI-2025-00481 · North Manufacturing"
          backArrow={true}
        />
      }
    >
      <ScrollView>
        <View className={PageHeaderStyle.container}>
          <View className={PageHeaderStyle.headerContent}>
            <View className={PageHeaderStyle.userInfo}>
              <Text className={PageHeaderStyle.date}>PI-2025-00481 · RM01</Text>
              <Text className={PageHeaderStyle.greeting}>Find material</Text>
              <Text className={PageHeaderStyle.location}>
                Search downloaded scope or scan a material barcode or QR code.
              </Text>
            </View>
            <View>
              <StatusBadge
                statusType="success"
                title="Scope available offline"
                icon={<Cloud color={Colors.brandTealBase} size={20} />}
              />
            </View>
          </View>
          <View className="flex-1 gap-[20px]">
            <Card>
              <View className={CountScreenStyle.container}>
                <View className="flex-1">
                  <InputText
                    icon={<Search color={Colors.brandBlue} />}
                    floatingLabel={false}
                    iconPosition="left"
                    label={false}
                    placeholder="Material Code, Partial code, description, or barcode"
                  />
                </View>

                <Button
                  title="Scan barcode / QR"
                  variant="filled"
                  buttonType="iconText"
                  icon={<ScanLine color={Colors.white} size={18} />}
                />
              </View>
            </Card>
            <View className="flex-row gap-[20px]">
              <View className="flex-[2]">
                <DownloadScope
                  sectionHeaderProps={{
                    textProps: {
                      title: 'Recently accessed materials',
                      eyebrow: 'Downloaded scope',
                    },
                    viewButtonProps: {
                      showViewAll: true,
                      viewAllButtonProps: {
                        title: 'Bin Order',
                        buttonType: 'text',
                        iconPosition: 'left',
                        icon: (
                          <ChevronDown color={Colors.brandBlue} size={20} />
                        ),
                        paddingHorizontal: 0,
                      },
                    },
                  }}
                  downloadScope={downloadScope}
                />
              </View>
              <View className="flex-[1]">
                <ScheduleScope
                  sectionHeader={{
                    textProps: {
                      title: 'Schedule scope',
                    },
                  }}
                  scheduleScopeData={scheduleScopeData}
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </Layout>
  );
}

export const CountScreenStyle = {
  container: 'flex-row p-[20px] justify-between gap-[20px]',
};
