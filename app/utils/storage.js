import * as SecureStore from 'expo-secure-store';

export const saveDocument = async (document) => {
  try {
    const key = `document_${document.id}`;
    const value = JSON.stringify(document);
    await SecureStore.setItemAsync(key, value);
  } catch (err) {
    console.error(err);
  }
};

export const getDocument = async (id) => {
  try {
    const key = `document_${id}`;
    const value = await SecureStore.getItemAsync(key);
    return value ? JSON.parse(value) : null;
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const deleteDocument = async (id) => {
  try {
    const key = `document_${id}`;
    await SecureStore.deleteItemAsync(key);
  } catch (err) {
    console.error(err);
  }
};
