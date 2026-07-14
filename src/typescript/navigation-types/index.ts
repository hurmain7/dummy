import {NavigationContainer, NavigationProp} from '@react-navigation/native';

export type NavigationProps = Partial<React.ComponentProps<typeof NavigationContainer>>;
export type Navigation = <T extends {}>(navigation: NavigationProp<T>) => void;
