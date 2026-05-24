const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY
);

async function getLatestMeasurements() {
    const { data, error } = await supabase
        .from('battery_measurements')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();
    
    if (error) throw error;
    return data;
}

async function getSOHHistory() {
    const { data, error } = await supabase
        .from('battery_measurements')
        .select('soh, created_at')
        .order('created_at', { ascending: true })
        .limit(50);
    
    if (error) throw error;
    return data;
}

async function getVIHistory() {
    const { data, error } = await supabase
        .from('battery_measurements')
        .select('voltage, current, created_at')
        .order('created_at', { ascending: true })
        .limit(50);
    
    if (error) throw error;
    return data;
}

module.exports = { supabase, getLatestMeasurements, getSOHHistory, getVIHistory };