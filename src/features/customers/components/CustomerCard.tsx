import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {Customer} from '@/features/customers/types/customer';
import {colors} from '@/theme/colors';

interface Props {
  customer: Customer;
  onPress: (customerId: number) => void;
}

export function CustomerCard({customer, onPress}: Props): React.JSX.Element {
  return (
    <Pressable style={styles.card} onPress={() => onPress(customer.id)}>
      <View style={styles.headerRow}>
        <Text style={styles.name} numberOfLines={1}>
          {customer.firstName} {customer.lastName}
        </Text>
        <Text style={styles.gender}>{customer.gender}</Text>
      </View>
      <Text style={styles.meta}>Age: {customer.age}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    color: colors.textPrimary,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
    fontSize: 16,
  },
  gender: {
    backgroundColor: colors.brandSoft,
    color: colors.brand,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
    fontSize: 12,
    textTransform: 'capitalize',
  },
  meta: {
    marginTop: 8,
    color: colors.textSecondary,
    fontSize: 14,
  },
});
