declare module '*.js' {
  const value: any;
  export default value;
}

declare module '*.jsx' {
  const value: any;
  export default value;
}

declare module '*.scss' {
  const content: { [className: string]: string };
  export default content;
}

declare module 'ui-component/cards/MainCard' {
  const MainCard: any;
  export default MainCard;
}
