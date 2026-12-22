<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/forms.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
