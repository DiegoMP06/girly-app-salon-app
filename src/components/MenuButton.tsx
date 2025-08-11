import { useNavigation } from '@react-navigation/native'
import { Pressable } from 'react-native'
import { Bars4Icon } from 'react-native-heroicons/solid'
import { Pages } from '../types';
import { StackNavigationProp } from '@react-navigation/stack';

export default function MenuButton() {
    const navigation = useNavigation<StackNavigationProp<Pages>>();

    return (
        <Pressable className="p-2 mr-4" onPress={() => navigation.navigate('Menu')}>
            <Bars4Icon size={36} color="#881337" />
        </Pressable>
    )
}
