import styled from "styled-components";

const FilterBar = styled.div`
  display: flex;
  gap: 10px;
  margin: 20px 0;
  flex-wrap: wrap;
`;

const FilterButton = styled.button`
  padding: 10px 18px;
  background: #eee;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #ddd;
  }

  &.active {
    background: #bcd7ff;
  }
`;

export default function CarFilters({ brands, active, onSelect }) {
    return (
        <FilterBar>
            <FilterButton
                className={active === null ? "active" : ""}
                onClick={() => onSelect(null)}
            >
                Всі
            </FilterButton>

            {brands.map((b) => (
                <FilterButton
                    key={b}
                    className={active === b ? "active" : ""}
                    onClick={() => onSelect(b)}
                >
                    {b}
                </FilterButton>
            ))}
        </FilterBar>
    );
}
