interface ListProps<T> {
    items: T[];
    render: (item: T, index: number) => React.ReactNode;
}

/** Component that renders a list of components */
export const List = <T,>({ items, render }: ListProps<T>) => {
    return items.map((item, index) => render(item, index));
};
