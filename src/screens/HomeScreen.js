import { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import PostCard from "../components/PostCard";
import PostModal from "../components/PostModal";
import { getPosts, savePosts } from "../utils/storage";
import { Dimensions } from "react-native";

export default function HomeScreen() {
  const [posts, setPosts] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editPost, setEditPost] = useState(null);
  const screenWidth = Dimensions.get("window").width;
  const numColumns = screenWidth > 900 ? 4 : screenWidth > 600 ? 3 : 2;
  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const data = await getPosts();
    setPosts(data);
  };

  const handleSave = async (post) => {
    let updatedPosts;

    if (post.id) {
      updatedPosts = posts.map(p => p.id === post.id ? post : p);
    } else {
      post.id = Date.now();
      updatedPosts = [...posts, post];
    }

    setPosts(updatedPosts);
    await savePosts(updatedPosts);
    setModalVisible(false);
    setEditPost(null);
  };

  const handleDelete = async (id) => {
    const updatedPosts = posts.filter(p => p.id !== id);
    setPosts(updatedPosts);
    await savePosts(updatedPosts);
  };

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: "#f5f5f5" }}>
      <Text
        style={{
            fontSize: 24,
            fontWeight: "bold",
            textAlign: "center",
            marginTop: 20   
        }}
        >
        Post Manager
        </Text>

      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        style={{
          backgroundColor: "#007bff",
          padding: 12,
          borderRadius: 8,
          marginVertical: 10,
         alignSelf: "flex-end",       
        }}
      >
        <Text style={{ color: "#fff" }}>
          + Add Post
        </Text>
      </TouchableOpacity>

     <FlatList
        data={posts}
        numColumns={numColumns}
        key={numColumns} // important for re-render
        keyExtractor={(item) => item.id?.toString()}
        columnWrapperStyle={{ justifyContent: "flex-start", gap: 10 }}
        renderItem={({ item }) => (
            <PostCard
            post={item}
            onEdit={() => {
                setEditPost(item);
                setModalVisible(true);
            }}
            onDelete={() => handleDelete(item.id)}
            />
        )}
    />

      <PostModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditPost(null);
        }}
        onSave={handleSave}
        editPost={editPost}
      />
    </View>
  );
}