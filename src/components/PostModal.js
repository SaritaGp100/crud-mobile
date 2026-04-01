import { useEffect, useState } from "react";
import { Dimensions } from "react-native";

import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image
} from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function PostModal({ visible, onClose, onSave, editPost }) {
  const screenWidth = Dimensions.get("window").width;
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const modalWidth =
  screenWidth > 900 ? "40%" :
  screenWidth > 600 ? "60%" :
  "90%";

  useEffect(() => {
    if (editPost) {
      setTitle(editPost.title);
      setDescription(editPost.description);
      setImage(editPost.image);
    } else {
      setTitle("");
      setDescription("");
      setImage("");
    }
  }, [editPost, visible]);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync();

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (!title || !description || !image) {
      alert("All fields are required");
      return;
    }

    onSave({
      id: editPost?.id,
      title,
      description,
      image
    });
  };

  return (
    <Modal transparent visible={visible} animationType="fade">        
      <View style={{
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center"
      }}>
      
       <View style={{
            width: modalWidth,
            backgroundColor: "#fff",
            borderRadius: 12,
            padding: 20,
            elevation: 5,
            maxHeight: "85%"   
       }}>

          <Text style={{
            fontSize: 18,
            fontWeight: "bold",
            marginBottom: 10,
            textAlign: "center"
          }}>
            {editPost ? "Edit Post" : "Add Post"}
          </Text>
     
          <TextInput
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
            style={{
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 8,
                padding: 10,
                marginBottom: 10,
                width: "100%"
            }}
          />

        <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={{
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: 8,
            padding: 10,
            marginBottom: 10,
            width: "100%",
            height: 100
        }}
        />         
         
          {image ? (
            <Image
              source={{ uri: image }}
              style={{
                width: "100%",
                height: 120,
                resizeMode: "contain",
                marginBottom: 10
              }}
            />
          ) : null}
          
          <TouchableOpacity
            onPress={pickImage}
            style={{
              backgroundColor: "#6c757d",
              padding: 10,
              borderRadius: 8,
              marginBottom: 10
            }}
          >
            <Text style={{ color: "#fff", textAlign: "center" }}>
              Choose Image
            </Text>
          </TouchableOpacity>
      
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>

            <TouchableOpacity
              onPress={handleSubmit}
              style={{
                backgroundColor: "#28a745",
                padding: 10,
                borderRadius: 8,
                flex: 1,
                marginRight: 5
              }}
            >
              <Text style={{ color: "#fff", textAlign: "center" }}>
                Save
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onClose}
              style={{
                backgroundColor: "#dc3545",
                padding: 10,
                borderRadius: 8,
                flex: 1,
                marginLeft: 5
              }}
            >
              <Text style={{ color: "#fff", textAlign: "center" }}>
                Cancel
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </View>
    </Modal>
  );
}