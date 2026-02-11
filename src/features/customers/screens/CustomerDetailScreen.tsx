import React, {useEffect} from 'react';
import {ActivityIndicator, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {
  clearCustomerDetail,
  loadCustomerDetail,
} from '@/features/customers/slices/customerDetailSlice';
import {RootStackParamList} from '@/app/navigation/types';
import {useAppDispatch, useAppSelector} from '@/store/hooks';
import {colors} from '@/theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'CustomerDetail'>;

function DetailRow({label, value}: {label: string; value?: string | number}): React.JSX.Element {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value ?? '-'}</Text>
    </View>
  );
}

export function CustomerDetailScreen({route}: Props): React.JSX.Element {
  const {t} = useTranslation();
  const dispatch = useAppDispatch();
  const {item, isLoading, error} = useAppSelector(state => state.customerDetail);

  useEffect(() => {
    dispatch(loadCustomerDetail(route.params.customerId));

    return () => {
      dispatch(clearCustomerDetail());
    };
  }, [dispatch, route.params.customerId]);

  if (isLoading) {
    return (
      <View style={styles.centerContent}>
        <ActivityIndicator size="large" color={colors.brand} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContent}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!item) {
    return (
      <View style={styles.centerContent}>
        <Text style={styles.subText}>{t('noData')}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('basicInfo')}</Text>
        <DetailRow label="Name" value={`${item.firstName} ${item.lastName}`} />
        <DetailRow label={t('age')} value={item.age} />
        <DetailRow label={t('gender')} value={item.gender} />
        <DetailRow label={t('email')} value={item.email} />
        <DetailRow label={t('phone')} value={item.phone} />
        <DetailRow
          label={t('address')}
          value={`${item.address?.address ?? ''} ${item.address?.city ?? ''} ${item.address?.state ?? ''}`}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('companyInfo')}</Text>
        <DetailRow label="Name" value={item.company?.name} />
        <DetailRow label="Department" value={item.company?.department} />
        <DetailRow label="Title" value={item.company?.title} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('bankInfo')}</Text>
        <DetailRow label="Card Number" value={item.bank?.cardNumber} />
        <DetailRow label="Card Type" value={item.bank?.cardType} />
        <DetailRow label="Card Expire" value={item.bank?.cardExpire} />
        <DetailRow label="Currency" value={item.bank?.currency} />
        <DetailRow label="IBAN" value={item.bank?.iban} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 36,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  section: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  detailRow: {
    paddingVertical: 7,
    borderBottomColor: colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  detailLabel: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  detailValue: {
    color: colors.textPrimary,
    fontSize: 15,
    marginTop: 2,
  },
  subText: {
    marginTop: 8,
    color: colors.textSecondary,
    fontSize: 14,
  },
  errorText: {
    color: colors.danger,
    fontSize: 14,
  },
});
