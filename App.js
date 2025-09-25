import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import BookList from './screens/bookList/BookList';
import MyBooks from './screens/myBooks/MyBooks';
import Profile from './screens/profile/Profile';
import BottomBarIcon from './components/shared/bottomBarIcon/BottomBarIcon';

const Tab = createBottomTabNavigator();

const App = () => {

  return (
  <NavigationContainer>
    <Tab.Navigator screenOptions={{
      headerShown: false,
      sceneStyle: {
        paddingTop: 60
      },
      tabBarActiveTintColor: '#177F10',
      tabBarInactiveTintColor: '#CCCCCC'
    }}>
      <Tab.Screen 
      name='bookList' 
      component={BookList}
      options={{
        tabBarLabel: "Books",
        tabBarIcon: ({ focused }) => <BottomBarIcon name='book' focused={focused} />
      }} />
      <Tab.Screen 
      name='myBooks' 
      component={MyBooks} 
      options={{
        tabBarLabel: "My Books",
        tabBarIcon: ({ focused }) => <BottomBarIcon name='library' focused={focused} />
      }}/>
      <Tab.Screen 
      name='profile' 
      component={Profile} 
        options={{
        tabBarLabel: "Profile",
        tabBarIcon: ({ focused }) => <BottomBarIcon name='person' focused={focused} />
      }}/>
    </Tab.Navigator>
  </NavigationContainer>
  )

  
}

export default App;


