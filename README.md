# Senior Mobile Application Developer Test

React Native + TypeScript starter with:
- React Navigation v7
- Redux Toolkit
- i18n (i18next)
- HomeScreen + CustomerDetailScreen
- API: https://dummyjson.com/docs/users
- Search + pagination (10 items per page)

## Folder Structure

```
src/
  api/
  app/navigation/
  features/customers/
    components/
    screens/
    services/
    slices/
    types/
  localization/
  store/
  theme/
```

## Install and Run

```bash
npm install
npm run ios
# or
npm run android
```

## Notes

- HomeScreen:
  - Calls `/users` and `/users/search`
  - Shows name, surname, age, gender
  - Supports search + infinite pagination (`limit=10`)
- CustomerDetailScreen:
  - Calls `/users/:id`
  - Shows basic info + company + bank
