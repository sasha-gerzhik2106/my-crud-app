export const data = [
  {
    label: "Главная",
    action: () => {
      console.log("Перешли на Главная");
      // здесь можно сделать: window.location.href = "/"
    }
  },
  {
    label: "Все посты",
    action: () => {
      console.log("Перешли на Все посты");
    }
  },
  {
    label: "Создать пост",
    action: () => {
      console.log("Перешли на Создать пост");
    }
  }
];