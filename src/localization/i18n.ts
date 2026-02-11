import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';

const resources = {
  en: {
    translation: {
      customers: 'Customers',
      searchPlaceholder: 'Search by name, email, or company',
      noData: 'No customers found',
      loading: 'Loading...',
      loadMoreError: 'Cannot load more customers. Try again.',
      pullToRefresh: 'Pull to refresh',
      customerDetail: 'Customer Detail',
      basicInfo: 'Basic Information',
      companyInfo: 'Company',
      bankInfo: 'Bank',
      paginationSummary: 'Loaded {{loaded}} / {{total}}',
      pageLabel: 'Page {{page}}',
      loadingMore: 'Loading more...',
      endOfList: 'All customers loaded',
      age: 'Age',
      gender: 'Gender',
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
