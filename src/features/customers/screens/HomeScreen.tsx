import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {CustomerCard} from '@/features/customers/components/CustomerCard';
import {clearCustomersError, loadCustomers} from '@/features/customers/slices/customersSlice';
import {PAGE_SIZE} from '@/features/customers/services/customerApi';
import {RootStackParamList} from '@/app/navigation/types';
import {useAppDispatch, useAppSelector} from '@/store/hooks';
import {colors} from '@/theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({navigation}: Props): React.JSX.Element {
  const {t} = useTranslation();
  const dispatch = useAppDispatch();
  const {
    items,
    page,
    total,
    query,
    isInitialLoading,
    isFetchingMore,
    isRefreshing,
    error,
  } = useAppSelector(state => state.customers);

  const [searchText, setSearchText] = useState(query);

  useEffect(() => {
    dispatch(loadCustomers({query: '', page: 0}));
  }, [dispatch]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (searchText !== query) {
        dispatch(loadCustomers({query: searchText, page: 0}));
      }
    }, 350);

    return () => clearTimeout(timeout);
  }, [dispatch, query, searchText]);

  const canLoadMore = useMemo(() => items.length < total, [items.length, total]);
  const currentPage = useMemo(() => page + 1, [page]);

  const onLoadMore = useCallback(() => {
    if (!canLoadMore || isFetchingMore || isInitialLoading) {
      return;
    }

    dispatch(loadCustomers({query, page: page + 1}));
  }, [canLoadMore, dispatch, isFetchingMore, isInitialLoading, page, query]);

  const onRefresh = useCallback(() => {
    dispatch(clearCustomersError());
    dispatch(loadCustomers({query, page: 0}));
  }, [dispatch, query]);

  const onCardPress = useCallback(
    (customerId: number) => {
      navigation.navigate('CustomerDetail', {customerId});
    },
    [navigation],
  );

  const renderFooter = useCallback(() => {
    if (!isFetchingMore) {
      if (items.length === 0) {
        return null;
      }

      if (!canLoadMore) {
        return <Text style={styles.footerText}>{t('endOfList')}</Text>;
      }

      return null;
    }

    return (
      <View style={styles.footerLoading}>
        <ActivityIndicator color={colors.brand} />
        <Text style={styles.footerText}>{t('loadingMore')}</Text>
      </View>
    );
  }, [canLoadMore, isFetchingMore, items.length, t]);

  return (
    <View style={styles.container}>
      <TextInput
        value={searchText}
        onChangeText={setSearchText}
        placeholder={t('searchPlaceholder')}
        style={styles.searchInput}
        autoCorrect={false}
      />

      <View style={styles.paginationInfoRow}>
        <Text style={styles.paginationInfoText}>
          {t('paginationSummary', {loaded: items.length, total})}
        </Text>
        <Text style={styles.paginationInfoText}>{t('pageLabel', {page: currentPage})}</Text>
      </View>

      {error ? <Text style={styles.errorText}>{t('loadMoreError')}</Text> : null}

      {isInitialLoading ? (
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color={colors.brand} />
          <Text style={styles.subText}>{t('loading')}</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={item => `${item.id}`}
          renderItem={({item}) => <CustomerCard customer={item} onPress={onCardPress} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          onEndReached={onLoadMore}
          onEndReachedThreshold={0.4}
          ListEmptyComponent={<Text style={styles.subText}>{t('noData')}</Text>}
          ListFooterComponent={renderFooter}
          initialNumToRender={PAGE_SIZE}
          maxToRenderPerBatch={PAGE_SIZE}
          windowSize={11}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={colors.brand}
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  searchInput: {
    height: 46,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.card,
    paddingHorizontal: 14,
    marginBottom: 12,
    color: colors.textPrimary,
  },
  paginationInfoRow: {
    marginBottom: 10,
    backgroundColor: colors.brandSoft,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paginationInfoText: {
    color: colors.brand,
    fontWeight: '600',
    fontSize: 12,
  },
  listContent: {
    paddingBottom: 24,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerLoading: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  footerText: {
    marginTop: 8,
    color: colors.textSecondary,
    fontSize: 13,
    textAlign: 'center',
  },
  subText: {
    marginTop: 8,
    color: colors.textSecondary,
    fontSize: 14,
  },
  errorText: {
    color: colors.danger,
    marginBottom: 8,
  },
});
