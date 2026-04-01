import AsyncStorage from '@react-native-async-storage/async-storage';

export const getPosts = async () => {
  const data = await AsyncStorage.getItem("posts");
  return data ? JSON.parse(data) : [];
};

export const savePosts = async (posts) => {
  await AsyncStorage.setItem("posts", JSON.stringify(posts));
};
