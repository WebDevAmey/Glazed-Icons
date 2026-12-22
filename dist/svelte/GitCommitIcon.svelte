<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/git-commit.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
