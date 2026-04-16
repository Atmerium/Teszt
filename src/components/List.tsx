import './List.css';

export interface ListItem {
    line: string[];
}

export const List = ({
    line
}: ListItem) => {
    return (
        <div className="list-container">
            <ul>
                {line.map((item) => (
                    <li>{item}</li>
                ))}
            </ul>
        </div>
    );
};