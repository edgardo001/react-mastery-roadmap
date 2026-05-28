# 53 - React Native con Expo

Guía completa para construir aplicaciones móviles con React Native y Expo.

---

## 1. React Native vs React DOM

| React DOM | React Native |
|-----------|-------------|
| `div`, `span`, `p` | `View`, `Text` |
| CSS (`className`, `style`) | `StyleSheet.create()` |
| `hover`, `click` | `Pressable`, `onPress` |
| `document.querySelector` | No hay DOM |
| Navegador web | Dispositivo móvil |

React Native **no usa HTML ni CSS**. En lugar de `div` usamos `View`, en lugar de `p` usamos `Text`. No hay selectores CSS, todo se estila con objetos JavaScript (`StyleSheet`). No hay eventos del DOM como `onClick` — usamos `onPress`.

```jsx
// React DOM
<div onClick={handleClick} style={{ color: 'red' }}>Hola</div>

// React Native
<Pressable onPress={handleClick}>
  <Text style={{ color: 'red' }}>Hola</Text>
</Pressable>
```

## 2. Expo vs Bare React Native

**Expo** es el estándar moderno para iniciar proyectos React Native:

| Expo | Bare RN |
|------|---------|
| Configuración cero | Requiere Xcode/Android Studio |
| Actualizaciones OTA | Compilación nativa cada cambio |
| APIs nativas integradas | Configurar manualmente cada API |
| EAS Build para compilar | Compilar localmente |
| `expo start` | `npx react-native run-ios` |

Con Expo **no necesitas Xcode ni Android Studio** para empezar a desarrollar. Usa `npx expo start` y escanea el QR con Expo Go.

## 3. Componentes Core

### View
Contenedor equivalente a `div`. Soporta flexbox, padding, margin, etc.

```jsx
<View style={{ flex: 1, backgroundColor: '#fff' }} />
```

### Text
Equivalente a `span`/`p`. **Todo texto debe ir dentro de `Text`**.

```jsx
<Text style={{ fontSize: 18, fontWeight: 'bold' }}>Título</Text>
```

### ScrollView
Contenedor con scroll. Carga todo el contenido en memoria.

```jsx
<ScrollView>
  {items.map(item => <Text key={item.id}>{item.name}</Text>)}
</ScrollView>
```

### FlatList
Lista virtualizada — solo renderiza los elementos visibles.

```jsx
<FlatList
  data={tasks}
  renderItem={({ item }) => <TaskCard task={item} />}
  keyExtractor={item => item.id}
  onRefresh={refreshTasks}
  refreshing={isLoading}
/>
```

### Pressable
Botón táctil con feedback visual.

```jsx
<Pressable
  onPress={() => console.log('tap')}
  style={({ pressed }) => [{ opacity: pressed ? 0.5 : 1 }]}
>
  <Text>Presióname</Text>
</Pressable>
```

### TextInput
Campo de texto equivalente a `<input>` / `<textarea>`.

```jsx
<TextInput
  value={title}
  onChangeText={setTitle}
  placeholder="Título de la tarea"
  style={styles.input}
/>
```

## 4. Estilos: StyleSheet y Flexbox

No hay CSS. Los estilos son objetos JS con camelCase.

```jsx
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
  },
});
```

**Flexbox está activado por defecto** — todo `View` es `display: flex` con `flexDirection: 'column'` (a diferencia de CSS que es `row` por defecto).

### Propiedades flexbox comunes:
- `flexDirection: 'row' | 'column'` — dirección del eje principal
- `justifyContent: 'center' | 'space-between' | 'flex-start'` — alineación eje principal
- `alignItems: 'center' | 'stretch' | 'flex-start'` — alineación eje cruzado
- `flex: 1` — ocupar espacio disponible
- `gap: 8` — espacio entre hijos

## 5. Navegación con Expo Router

Expo Router usa **sistema de archivos** para definir rutas (similar a Next.js).

```jsx
// app/index.jsx → ruta "/"
// app/tasks.jsx → ruta "/tasks"
// app/tasks/[id].jsx → ruta "/tasks/42"

import { Link, useRouter } from 'expo-router';

// Navegación declarativa
<Link href="/tasks/42">Ver tarea</Link>

// Navegación imperativa
const router = useRouter();
router.push('/tasks/42');
```

En este proyecto usamos **React Navigation** directamente (no Expo Router) por su flexibilidad en apps con tabs + stack anidados.

## 6. Código Platform-Specific

Puedes tener archivos específicos por plataforma:

- `Componente.ios.jsx` — solo iOS
- `Componente.android.jsx` — solo Android
- `Componente.native.jsx` — iOS + Android (no web)

O usar `Platform.select`:

```jsx
import { Platform } from 'react-native';

const styles = StyleSheet.create({
  container: {
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 } },
      android: { elevation: 4 },
    }),
  },
});
```

## 7. APIs Nativas

### Cámara (expo-camera)

```jsx
import { CameraView, useCameraPermissions } from 'expo-camera';

const [permission, requestPermission] = useCameraPermissions();
if (!permission) return <View />;
if (!permission.granted) {
  return <Button title="Permitir cámara" onPress={requestPermission} />;
}
```

### Ubicación (expo-location)

```jsx
import * as Location from 'expo-location';

const location = await Location.getCurrentPositionAsync({});
console.log(location.coords.latitude, location.coords.longitude);
```

### Notificaciones (expo-notifications)

```jsx
import * as Notifications from 'expo-notifications';

const token = await Notifications.getExpoPushTokenAsync();
```

### Haptics (expo-haptics)

```jsx
import * as Haptics from 'expo-haptics';

Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
```

## 8. Despliegue

### EAS Build (Expo Application Services)

```bash
eas build --platform ios
eas build --platform android
```

### App Store (iOS)
1. Crear certificado en Apple Developer
2. `eas build --platform ios --auto-submit`
3. Subir a App Store Connect

### Google Play (Android)
1. Crear keystore
2. `eas build --platform android`
3. Subir APK/AAB a Google Play Console

## 9. Proyecto: Task Manager

El proyecto incluido en este módulo es un **gestor de tareas** mobile con:

- FlatList con pull-to-refresh
- Navegación entre pantallas (Tabs + Stack)
- Persistencia con AsyncStorage
- Prioridades (baja, media, alta)
- Feedback háptico al completar tareas
- Exportación de datos como JSON
- Tema claro/oscuro

## 10. Ejercicios Prácticos

### Ejercicio 1: Categorías
Agrega un campo `categoria` a cada tarea. Filtra las tareas por categoría en TasksScreen.

### Ejercicio 2: Búsqueda
Agrega una barra de búsqueda en TasksScreen que filtre tareas por título en tiempo real.

### Ejercicio 3: Notificaciones
Usa `expo-notifications` para recordar al usuario de una tarea en una fecha específica.

### Ejercicio 4: Compartir
Implementa `Share.share()` de React Native para compartir una tarea como texto.

### Ejercicio 5: Animaciones
Usa `Animated` para animar la entrada de nuevas tareas (fade in + slide up).

## Cómo ejecutar

```bash
npx expo start
# Escanea el QR con Expo Go en tu teléfono
# O presiona 'a' para Android / 'i' para iOS
```
