#!/usr/bin/env bash
# Simple export to default export replacement

# Enable globstar and nullglob for recursive matching
shopt -s globstar nullglob

# Iterate through all .js and .jsx files in src/pages subdirectories
for file in src/pages/*/*.jsx; do
  if [[ -f "$file" ]]; then
    # Replace any line starting with export to export default
    sed -i '' -E 's/^export\s+(.*)/export default \1/' "$file"
    echo "Updated exports in $file"
  fi
done

# Disable nullglob to restore default behavior
shopt -u nullglob

#!/usr/bin/env bash
# Replace named exports with default exports at the end of the file

# Enable globstar and nullglob for recursive matching
shopt -s globstar nullglob

# Iterate through all .js and .jsx files in src/pages subdirectories
for file in src/pages/*/*.{js,jsx}; do
  if [[ -f "$file" ]]; then
    # Extract the first named export (const, function, or class)
    name=$(grep -E '^export\s+const\s+[A-Z][A-Za-z_]\w*' "$file" | head -n1 | awk '{print $3}')
    if [[ -n "$name" ]]; then
      # Remove any existing default export
      sed -i '' '/^export default/d' "$file"
      # Replace the named export declaration by removing "export "
      sed -i '' -E "s/^export const $name/const $name/" "$file"
      # Append default export at end
      printf "\nexport default %s;\n" "$name" >> "$file"
      echo "Processed $file → export default $name appended"
    else
      echo "No named export found in $file"
    fi
  fi
done

# Disable nullglob to restore default behavior
shopt -u nullglob