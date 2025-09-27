# APP 1 - Exemplos de Componentes React Native

Este aplicativo foi desenvolvido em **React Native com Expo** para demonstrar o uso dos principais componentes básicos.

## Componentes Utilizados

- **View** → Estruturação da interface em todas as telas.
- **Text** → Exibição de textos (Home, Inputs, Listas).
- **TextInput** → Tela `two.tsx` (campo de entrada de texto).
- **Button** → Títulos e ações em várias telas.
- **Alert** → Exemplo na tela `home.tsx`.
- **Image** → (Adicionar exemplo em outra tela, como avatar ou logo).
- **Modal** → Tela `modal.tsx`.
- **ActivityIndicator** → (Pode ser usado em `home.tsx` ao carregar algo).
- **FlatList** → Tela `lists.tsx`.
- **SectionList** → Tela `lists.tsx`.
- **SafeAreaView** → Pode envolver a tela `home.tsx` para respeitar bordas.
- **ScrollView** → Para rolagem de conteúdo longo.
- **StatusBar** → Configuração da barra de status (cor, estilo).
- **Switch** → Tela `two.tsx`.
- **TouchableOpacity** → Pode substituir `Button` para botões customizados.

## Notas de Depreciação
- O componente **Button** é básico, mas limitado → substituição recomendada: `TouchableOpacity` ou `Pressable` para estilização avançada.
- Não é possível adicionar o componente **Styles** no **Button**
- Alguns componentes de UI mais ricos podem ser usados via **React Native Paper** ou **Native Base**.
