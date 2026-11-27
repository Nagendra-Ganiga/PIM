import { View, Text } from 'react-native';
import React from 'react';
import Button from '../UI/Button/Button';
import {
  ArrowLeft,
  BellIcon,
  ChevronDown,
  UserIcon,
  Wifi,
} from 'lucide-react-native';
import Colors from '../../styles/Colors';
import { useNavigation } from '@react-navigation/native';

type HeaderProps = {
  title?: string;
  subtitle?: string;
  backArrow?: boolean;
};

export default function Header({
  title,
  subtitle,
  backArrow = false,
}: HeaderProps) {
  const navigation = useNavigation();

  return (
    <View className={HeaderStyles.headerContainer}>
      <View className={HeaderStyles.leftSection}>
        {backArrow && (
          <View>
            <Button
              variant="backButton"
              buttonType="icon"
              onPress={() => navigation.goBack()}
              icon={<ArrowLeft size={20} />}
              paddingHorizontal={10}
              paddingVertical={10}
            />
          </View>
        )}

        <View className={HeaderStyles.titleContainer}>
          <Text className={HeaderStyles.title}>{title}</Text>
          {subtitle && (
            <Text className={HeaderStyles.subtitle}>{subtitle}</Text>
          )}
        </View>
      </View>
      <View className={HeaderStyles.rightSection}>
        <View>
          <Button
            buttonType="iconText"
            title="Offline"
            variant="success"
            rounded
            icon={<Wifi size={16} color={Colors.brandTealBase} />}
            fontSize={12}
            paddingVertical={8}
          />
        </View>
        <View>
          <BellIcon size={24} />
        </View>
        <View className={HeaderStyles.userSection}>
          <View>
            <UserIcon size={24} />
          </View>
          <View className={HeaderStyles.userInfo}>
            <Text className={HeaderStyles.userName}>Alex Khan</Text>
            <Text className={HeaderStyles.userRole}>Inventory Counter</Text>
          </View>
          <View>
            <ChevronDown size={20} color={Colors.mediumGray} />
          </View>
        </View>
      </View>
    </View>
  );
}

export const HeaderStyles = {
  headerContainer:
    'flex w-full flex-row items-center justify-between h-[75px] bg-white border-lightGray border-b-[1px] py-[10px] px-[20px]',
  leftSection: 'flex flex-row items-center gap-[15px] ',
  rightSection: 'flex flex-row items-center gap-[25px] ',
  titleContainer: 'flex flex-col gap-[0px]',
  title: 'text18BDarkNavyBlue',
  subtitle: 'text12RMediumGray',
  userSection:
    'flex flex-row items-center gap-[15px] border-l-[1px] pl-[15px] border-l-lightGray',
  userInfo: 'flex flex-col gap-[-2px]',
  userName: 'text12BDarkNavyBlue',
  userRole: 'text10RMediumGray',
};
