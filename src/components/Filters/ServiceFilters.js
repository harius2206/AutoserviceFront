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

export default function ServiceFilters({ ranges, active, onSelect }) {
    return (
        <FilterBar>
            <FilterButton
                className={active === null ? "active" : ""}
                onClick={() => onSelect(null)}
            >
                Всі
            </FilterButton>

            {ranges.map((r) => (
                <FilterButton
                    key={r.label}
                    className={active === r.label ? "active" : ""}
                    onClick={() => onSelect(r)}
                >
                    {r.label}
                </FilterButton>
            ))}
        </FilterBar>
    );
}
