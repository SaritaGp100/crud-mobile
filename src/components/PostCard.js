import { View, Text, Image, TouchableOpacity } from "react-native";
import { Dimensions } from "react-native";
import { StyleSheet } from "react-native";

export default function PostCard({ post, onEdit, onDelete }) {
    const screenWidth = Dimensions.get("window").width;
    const numColumns = screenWidth > 900 ? 4 : screenWidth > 600 ? 3 : 2;
    const cardWidth = (screenWidth - 40) / numColumns - 10;
    const styles = StyleSheet.create({
  editBtn: {
    flex: 1,
    backgroundColor: "#ffc107",
    padding: 8,
    borderRadius: 6,
    alignItems: "center"
  },
  deleteBtn: {
    flex: 1,
    backgroundColor: "#dc3545",
    padding: 8,
    borderRadius: 6,
    alignItems: "center"
  },
  btnText: {
    color: "#000",
    fontWeight: "600"
  }
});
  return (
  <View style={{
    width: cardWidth,
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    elevation: 3
  }}>
      
      <Image
        source={{ uri: post.image }}
        style={{
          width: "100%",
          height: 150,
          resizeMode: "contain",
          borderRadius: 10,
          backgroundColor: "#f0f0f0"
        }}
      />

      <Text style={{ fontWeight: "bold", marginTop: 5,  textAlign: "center"  }}>
        {post.title}
      </Text>

      <Text numberOfLines={2} style={{ fontSize: 12,  textAlign: "center"  }}>
        {post.description}
      </Text>

      <View style={{
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
        gap: 10
        }}>
        <TouchableOpacity style={styles.editBtn} onPress={onEdit}>
            <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn} onPress={onDelete}>
            <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
     </View>

    </View>
  );
}