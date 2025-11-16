import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export function AnalyticsScripts() {
  const [scripts, setScripts] = useState<string[]>([]);

  useEffect(() => {
    async function loadTrackers() {
      const { data } = await supabase
        .from('analytics_trackers')
        .select('script_code')
        .eq('is_active', true);

      if (data) {
        setScripts(data.map(t => t.script_code));
      }
    }

    loadTrackers();
  }, []);

  useEffect(() => {
    scripts.forEach((scriptCode) => {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = scriptCode.trim();

      const scripts = tempDiv.querySelectorAll('script');
      scripts.forEach((scriptElement) => {
        const newScript = document.createElement('script');

        if (scriptElement.src) {
          newScript.src = scriptElement.src;
        }

        if (scriptElement.innerHTML) {
          newScript.innerHTML = scriptElement.innerHTML;
        }

        Array.from(scriptElement.attributes).forEach(attr => {
          if (attr.name !== 'src') {
            newScript.setAttribute(attr.name, attr.value);
          }
        });

        document.head.appendChild(newScript);
      });

      const noscripts = tempDiv.querySelectorAll('noscript');
      noscripts.forEach((noscript) => {
        document.body.appendChild(noscript.cloneNode(true));
      });
    });
  }, [scripts]);

  return null;
}
