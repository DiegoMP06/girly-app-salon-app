import { ScrollView, View } from "react-native";
import ProfileForm from "../../components/forms/ProfileForm";
import useRole from "../../hooks/useRole";
import PasswordForm from "../../components/forms/PasswordForm";

export default function EditProfileView() {
    useRole({ middleware: 'user' })

    return (
        <View className="bg-gray-100 flex-1">
            <ScrollView className="mx-4">
                <ProfileForm />

                <PasswordForm />
            </ScrollView>
        </View>
    )

}
