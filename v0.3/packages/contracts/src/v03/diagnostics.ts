const schemaFields=new Set(['actions','data','action_type','depends_on','local_ref','evidence_refs','rule','threshold',
    'kind','field_key','unit','record_type_ref','module_ref','values','values_patch','provenance','estimated_values',
    'schedule','occurred_at','time_precision','timezone','clarification','choices','blocking_fields','context_ref','intent','schema_version']);
export function diagnosticPath(parts:readonly PropertyKey[]):(string|number)[]{
  const safe:(string|number)[]=[];
  for(const part of parts){
    if(typeof part==='string'&&schemaFields.has(part))safe.push(part);
    else if(typeof part!=='symbol'&&/^\d{1,3}$/.test(String(part)))safe.push(Number(part));
    else break;
  }
  return safe;
}
